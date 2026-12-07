import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { SYSTEM_PROMPT_DYNAMIC_BOUNDARY } from "@anthropic-ai/claude-agent-sdk";
import { infoFor } from "../agents/v5/agent";
import { createToolSession, runV5Tool, type ToolName, v5Tools } from "../agents/v5/tools";
import { buildV7SystemPrompt } from "../agents/v7/prompt";
import { buildV8SystemPrompt } from "../agents/v8/prompt";
import { bestPromotion, nextPromotion, promoShortfall } from "../src/shared/promotions";
import { LUNCH, makeBackend, makeContext, restaurantData } from "./support/fixtures";
import { watchBackend } from "../src/server/ticket";

const LOG_DIR = mkdtempSync(join(tmpdir(), "v8-test-"));
process.env.AGENT_LOG_DIR = LOG_DIR;
test.after(() => rmSync(LOG_DIR, { recursive: true, force: true }));

/** A backend and a tool session where the restaurant applies its codes itself. */
function autoTools() {
  const { backend, state } = makeBackend();
  const session = createToolSession(backend, undefined, { autoPromo: true, mergeOrders: true });
  const call = (name: ToolName, input: Record<string, unknown>) => runV5Tool(backend, session, name, input);
  const quoteId = (content: string) => /^Báo giá (Q\d+-[0-9a-f]{4}) /.exec(content)?.[1] ?? assert.fail(content);
  return { state, session, call, quoteId };
}
const comTam = (quantity: number) => [{ item: "com-tam", quantity }];

test("v8 tools: an order that qualifies gets the code by itself, and the agent is told to say so", () => {
  const { state, call, quoteId } = autoTools();
  const out = call("quote_order", { items: comTam(4), fulfillment: "pickup" });
  assert.equal(out.isError, false, out.content);
  assert.match(out.content, /giảm giá 22\.000đ \(mã GIAM10\)/);
  assert.match(out.content, /quán đã tự áp mã GIAM10 .* báo khách/);
  assert.equal(call("place_order", { quote_id: quoteId(out.content), name: "Lan", phone: "0901234567" }).isError, false);
  assert.equal([...state.orders.values()][0].quote.promoCode, "GIAM10", "the order placed carries the code");
});

/** A pending pickup order of 3 cơm tấm (165.000đ), placed in this conversation. */
function withPendingOrder() {
  const tools = autoTools();
  const first = tools.call("quote_order", { items: comTam(3), fulfillment: "pickup" });
  const placed = tools.call("place_order", { quote_id: tools.quoteId(first.content), name: "Thuy", phone: "0395844243" });
  const orderId = /Đã tạo đơn (BNM-\d+)/.exec(placed.content)?.[1] ?? assert.fail(placed.content);
  return { ...tools, orderId };
}

test("v8 tools: dishes added to a pending order are quoted with it, and the code applies to the whole", () => {
  const { state, call, quoteId, orderId } = withPendingOrder();
  const out = call("quote_order", {
    items: [{ item: "ca-phe-sua-da", quantity: 1 }, { item: "che-ba-mau", quantity: 1 }],
    fulfillment: "pickup",
    merge_with: { order_id: orderId, phone: "0395844243" },
  });
  assert.equal(out.isError, false, out.content);
  assert.match(out.content, /3 × Cơm tấm/, "the old dishes are in the merged quote");
  assert.match(out.content, /quán đã tự áp mã GIAM10/, "165.000đ + 59.000đ reaches 200.000đ");
  assert.match(out.content, new RegExp(`huỷ đơn ${orderId}`), "the agent is told the old order goes");
  const placed = call("place_order", { quote_id: quoteId(out.content), name: "Thuy", phone: "0395844243" });
  assert.equal(placed.isError, false, placed.content);
  assert.match(placed.content, new RegExp(`Đơn ${orderId} đã gộp vào đơn BNM-\\d+.*không nói là huỷ`));
  const orders = [...state.orders.values()];
  assert.equal(orders.find((o) => o.id === orderId)?.status, "cancelled");
  const merged = orders.find((o) => o.id !== orderId);
  assert.equal(merged?.status, "pending");
  assert.equal(merged?.quote.promoCode, "GIAM10");
  assert.equal(merged?.quote.lines.length, 3);
  assert.match(merged?.note ?? "", new RegExp(`Gộp từ đơn ${orderId}`));
  // Looked up or cancelled later, maybe in another conversation: the old order says where its dishes went.
  for (const tool of ["get_order", "cancel_order"] as const) {
    const later = call(tool, { order_id: orderId.toLowerCase(), phone: "0395844243" });
    assert.match(later.content, new RegExp(`các món đã sang đơn ${merged!.id}; đơn ${merged!.id} đang chờ xác nhận.*không mời đặt lại`, "s"), tool);
  }
  assert.doesNotMatch(call("get_order", { order_id: merged!.id, phone: "0395844243" }).content, /đã sang đơn/);
});

test("v8 tools: an order the kitchen has started is not merged, and nothing changes", () => {
  const { state, call, orderId } = withPendingOrder();
  state.orders.get(orderId)!.status = "preparing";
  const out = call("quote_order", { items: comTam(1), fulfillment: "pickup", merge_with: { order_id: orderId, phone: "0395844243" } });
  assert.equal(out.isError, true);
  assert.match(out.content, /không gộp thêm được → đề xuất đặt riêng/);
  assert.equal(state.orders.size, 1);
});

test("v8 tools: if the old order moves on before the merged one is placed, the merged one is not placed", () => {
  const { state, call, quoteId, orderId } = withPendingOrder();
  const out = call("quote_order", { items: comTam(1), fulfillment: "pickup", merge_with: { order_id: orderId, phone: "0395844243" } });
  state.orders.get(orderId)!.status = "preparing";
  const placed = call("place_order", { quote_id: quoteId(out.content), name: "Thuy", phone: "0395844243" });
  assert.equal(placed.isError, true);
  assert.equal(state.orders.size, 1, "no second order");
  assert.equal(state.orders.get(orderId)?.status, "preparing");
});

test("v8 tools: a wrong phone cannot merge into someone else's order", () => {
  const { state, call, orderId } = withPendingOrder();
  const out = call("quote_order", { items: comTam(1), fulfillment: "pickup", merge_with: { order_id: orderId, phone: "0909000000" } });
  assert.equal(out.isError, true);
  assert.match(out.content, /ORDER_NOT_FOUND/);
  assert.equal(state.orders.size, 1);
});

test("v8 tools: the code that saves most wins; an order that qualifies for none gets none", () => {
  const { call } = autoTools();
  const big = call("quote_order", { items: comTam(6), fulfillment: "delivery", district: "Quận 3" });
  assert.match(big.content, /giảm giá 33\.000đ \(mã GIAM10\)/, "10% of 330.000đ beats a 15.000đ fee");
  const small = call("quote_order", { items: comTam(1), fulfillment: "pickup" });
  assert.equal(small.isError, false);
  assert.match(small.content, /giảm giá 0đ/);
  assert.doesNotMatch(small.content, /\(mã |tự áp/);
});

test("v8 tools: a code the customer names is checked as before, and kept when it is valid", () => {
  const { call } = autoTools();
  const short = call("quote_order", { items: [{ item: "tra-tac", quantity: 2 }], fulfillment: "pickup", promo_code: "GIAM10" });
  assert.equal(short.isError, true, "too small for GIAM10: the agent explains, as in S04");
  assert.match(short.content, /PROMO_MIN_NOT_MET/);
  const chosen = call("quote_order", { items: comTam(6), fulfillment: "delivery", district: "Quận 3", promo_code: "FREESHIP" });
  assert.match(chosen.content, /mã FREESHIP miễn phí giao/);
  assert.doesNotMatch(chosen.content, /tự áp/);
});

test("v8 tools: two codes at once get the better one that applies, with why the other does not", () => {
  const { state, call } = autoTools();
  const out = call("quote_order", { items: comTam(4), fulfillment: "delivery", district: "Quận 1", promo_code: "GIAM10, FREESHIP" });
  assert.equal(out.isError, false, out.content);
  assert.match(out.content, /giảm giá 22\.000đ \(mã GIAM10\)/);
  assert.match(out.content, /Mỗi đơn chỉ dùng một mã \(khách nhắc GIAM10, FREESHIP\)/);
  assert.match(out.content, /FREESHIP cần tạm tính từ 300\.000đ, đơn này 220\.000đ/);
  assert.equal(state.callLog.filter((c) => c.method === "quoteOrder").length, 2, "one quote to price it, one with the code");
});

test("v8 tools: quote_order tells the agent to leave the code out unless the customer names one", () => {
  const { backend } = makeBackend();
  const auto = v5Tools(backend, createToolSession(backend, undefined, { autoPromo: true })).find((t) => t.name === "quote_order");
  const plain = v5Tools(backend, createToolSession(backend)).find((t) => t.name === "quote_order");
  const describe = (t: typeof auto) => (t?.inputSchema as Record<string, { description?: string }>)?.promo_code?.description;
  assert.match(describe(auto) ?? "", /Chỉ khi khách tự nêu mã/);
  assert.match(describe(plain) ?? "", /nếu khách muốn dùng/);
});

test("v8 prompt: v7's, with the restaurant applying its codes, cached the same way", () => {
  const info = infoFor(makeContext(LUNCH));
  const [stable, boundary, now] = buildV8SystemPrompt(info);
  const [v7stable, , v7now] = buildV7SystemPrompt(info);
  assert.equal(boundary, SYSTEM_PROMPT_DYNAMIC_BOUNDARY);
  assert.equal(now, v7now);
  assert.match(stable, /quán tự áp khi đơn đủ điều kiện/);
  assert.match(stable, /9\. Khuyến mãi: quán tự áp\. .*không hỏi khách có mã không/);
  assert.doesNotMatch(stable, /9\. Mỗi đơn một mã khuyến mãi\./);
  assert.notEqual(stable, v7stable);
});

test("promotions: best code, the one an order is closest to, and why a code does not apply", () => {
  const promos = restaurantData.promotions;
  const at = (subtotal: number, fulfillment: "pickup" | "delivery", deliveryFee = fulfillment === "delivery" ? 25000 : 0) => ({ subtotal, fulfillment, deliveryFee });
  assert.equal(bestPromotion(promos, at(150000, "pickup")), undefined);
  assert.deepEqual(bestPromotion(promos, at(200000, "pickup")), { promo: promos[0], saving: 20000 });
  assert.equal(bestPromotion(promos, at(600000, "delivery"))?.saving, 50000, "GIAM10 tops out at 50.000đ");
  assert.equal(bestPromotion(promos, at(320000, "delivery", 40000))?.promo.code, "FREESHIP", "a 40.000đ fee beats 32.000đ off");
  assert.deepEqual(nextPromotion(promos, at(185000, "pickup")), { promo: promos[0], missing: 15000 });
  assert.equal(nextPromotion(promos, at(250000, "pickup")), undefined, "FREESHIP is for delivery only");
  assert.equal(nextPromotion(promos, at(250000, "delivery"))?.promo.code, "FREESHIP");
  assert.equal(promoShortfall(promos[1], at(500000, "pickup")), "FREESHIP chỉ dùng cho đơn giao tận nơi");
  assert.equal(promoShortfall(promos[0], at(300000, "pickup")), undefined);
});

test("v8 tools: a merge made in one conversation is known in another, each with its own view of the backend", () => {
  // The service hands each conversation the backend under its own proxy (the order pad's).
  const { backend } = makeBackend();
  const conversation = () => {
    const seen = watchBackend(backend, () => undefined);
    const session = createToolSession(seen, undefined, { autoPromo: true, mergeOrders: true });
    return (name: ToolName, input: Record<string, unknown>) => runV5Tool(seen, session, name, input);
  };
  const first = conversation();
  const quoteId = (content: string) => /^Báo giá (Q\d+-[0-9a-f]{4}) /.exec(content)?.[1] ?? assert.fail(content);
  const placed = first("place_order", { quote_id: quoteId(first("quote_order", { items: comTam(1), fulfillment: "pickup" }).content), name: "Thuy", phone: "0395844243" });
  const oldId = /Đã tạo đơn (BNM-\d+)/.exec(placed.content)?.[1] ?? assert.fail(placed.content);
  const merge = first("quote_order", { items: comTam(1), fulfillment: "pickup", merge_with: { order_id: oldId, phone: "0395844243" } });
  const merged = first("place_order", { quote_id: quoteId(merge.content), name: "Thuy", phone: "0395844243" });
  const newId = /Đã tạo đơn gộp (BNM-\d+)/.exec(merged.content)?.[1] ?? assert.fail(merged.content);
  assert.match(conversation()("get_order", { order_id: oldId, phone: "0395844243" }).content, new RegExp(`các món đã sang đơn ${newId}`));
});
