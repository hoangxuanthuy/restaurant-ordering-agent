import assert from "node:assert/strict";
import { mkdtemp, writeFile } from "node:fs/promises";
import { type AddressInfo, connect } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import type { AgentContext, CreateAgent, UsageRecord } from "../eval-kit/src/contract";
import { loadPricing } from "../eval-kit/src/metrics/usage-cost-calculator";
import { KIT_ROOT } from "../eval-kit/src/runner/scenario-loader";
import { ChatError, ChatService, type ChatServiceOptions, type Limits } from "../src/server/chat-service";
import { restaurantClock, vietnamIso } from "../src/server/clock";
import { createHttpServer } from "../src/server/http";
import { restaurantView } from "../src/server/restaurant";
import { emptyTicket, updateTicket, watchBackend } from "../src/server/ticket";
import { type TurnRecord, turnMetrics } from "../src/server/turn-log";
import { LUNCH, makeBackend, restaurantData } from "./support/fixtures";

const pricing = await loadPricing(KIT_ROOT);
const HAIKU = "claude-haiku-5-5";
const usage: UsageRecord[] = [{ model: HAIKU, inputTokens: 10, outputTokens: 100, cacheCreationInputTokens: 500, cacheReadInputTokens: 4_490 }];
const PHO = { itemId: "pho-bo", quantity: 2, size: "L", options: ["them-trung"] };
const MINH = { name: "Minh", phone: "0901112233", address: "12 Võ Văn Tần" };

/** An agent that orders phở on "đặt", looks up the order on "tra", fails on "lỗi" and takes its time on "chậm". */
const scriptedAgent: CreateAgent = (ctx: AgentContext) => ({
  async respond(message) {
    if (message === "lỗi") throw new Error("model overloaded");
    // Aborted after the model had answered once: that call is paid for.
    if (message === "dở dang") throw Object.assign(new Error("aborted"), { usage });
    if (message === "chậm") await new Promise((resolve) => setTimeout(resolve, 50));
    if (message === "đặt") {
      ctx.backend.quoteOrder({ items: [PHO], fulfillment: "delivery", district: "Quận 3" });
      const placed = ctx.backend.placeOrder({ items: [PHO], fulfillment: "delivery", district: "Quận 3" }, MINH);
      return { reply: placed.ok ? `Đã đặt ${placed.data.id}` : "Không đặt được", usage };
    }
    if (message.startsWith("tra ")) {
      const found = ctx.backend.getOrder(message.slice(4), MINH.phone);
      return { reply: found.ok ? found.data.status : "không thấy", usage };
    }
    ctx.backend.quoteOrder({ items: [PHO], fulfillment: "delivery", district: "Quận 3" });
    return { reply: `Dạ, ${ctx.now.slice(11, 16)}`, usage };
  },
  async close() {
    closed.push(ctx.conversationId);
  },
});
const closed: string[] = [];

function service(
  limits: Partial<Limits> = {},
  clock = () => LUNCH,
  write?: (record: TurnRecord) => void,
  suggest?: ChatServiceOptions["suggest"],
) {
  const { state, backend } = makeBackend();
  const records: TurnRecord[] = [];
  let now = 1_000_000;
  const chat = new ChatService({
    createAgent: scriptedAgent,
    backend,
    state,
    clock,
    pricing,
    turnLog: { write: write ?? ((record) => records.push(record)) },
    suggest,
    suggestWaitMs: 20,
    limits,
    now: () => now,
  });
  return { chat, state, records, advance: (ms: number) => (now += ms) };
}

const rejects = (promise: Promise<unknown>, code: ChatError["code"]) =>
  assert.rejects(promise, (error: unknown) => error instanceof ChatError && error.code === code && error.customerMessage.length > 0);

// ---------------------------------------------------------------- clock

test("clock: HH:MM is that time today in Vietnam, whatever the server's time zone", () => {
  const late = () => new Date("2026-12-03T18:30:00Z"); // 01:30 on 4 Dec in Vietnam
  assert.equal(restaurantClock("11:30", late)(), "2026-12-04T11:30:00+07:00");
  assert.equal(restaurantClock("live", late)(), "2026-12-04T01:30:00+07:00");
  assert.equal(restaurantClock("2026-12-02T20:52:00+07:00")(), "2026-12-02T20:52:00+07:00");
  assert.equal(vietnamIso(new Date("2026-12-02T04:30:00Z")), "2026-12-02T11:30:00+07:00");
  assert.throws(() => restaurantClock("25:00"), /RESTAURANT_TIME/);
  assert.throws(() => restaurantClock("lunch"), /RESTAURANT_TIME/);
});

// ---------------------------------------------------------------- ticket

test("ticket: a quote becomes the draft, with names from the menu instead of ids", () => {
  const { backend } = makeBackend();
  const ticket = emptyTicket();
  const result = backend.quoteOrder({ items: [PHO], fulfillment: "delivery", district: "Quận 3" });
  updateTicket(ticket, restaurantData, "quoteOrder", result);
  assert.ok(result.ok);
  const [line] = ticket.draft?.lines ?? [];
  assert.equal(line?.size, "Lớn");
  assert.deepEqual(line?.options, ["Thêm trứng chần"]);
  assert.equal(ticket.draft?.total, result.data.total);
  assert.equal(ticket.draft?.district, "Quận 3");
});

test("ticket: placing clears the draft; a lookup or a cancel updates the order in place", () => {
  const { backend } = makeBackend();
  const ticket = emptyTicket();
  const draft = { items: [PHO], fulfillment: "delivery" as const, district: "Quận 3" };
  updateTicket(ticket, restaurantData, "quoteOrder", backend.quoteOrder(draft));
  const placed = backend.placeOrder(draft, MINH);
  updateTicket(ticket, restaurantData, "placeOrder", placed);
  assert.ok(placed.ok);
  assert.equal(ticket.draft, null);
  updateTicket(ticket, restaurantData, "cancelOrder", backend.cancelOrder(placed.data.id, MINH.phone));
  assert.equal(ticket.orders.length, 1);
  assert.equal(ticket.orders[0]?.status, "cancelled");
});

test("ticket: a free-delivery code is marked, a percentage code is not", () => {
  const { backend } = makeBackend();
  const ticket = emptyTicket();
  const items = [{ itemId: "com-tam-suon", quantity: 6 }];
  updateTicket(ticket, restaurantData, "quoteOrder", backend.quoteOrder({ items, fulfillment: "delivery", district: "Quận 3", promoCode: "FREESHIP" }));
  assert.equal(ticket.draft?.freeDelivery, true);
  assert.equal(ticket.draft?.discount, ticket.draft?.deliveryFee, "the backend books it as a discount equal to the fee");
  updateTicket(ticket, restaurantData, "quoteOrder", backend.quoteOrder({ items, fulfillment: "delivery", district: "Quận 3", promoCode: "GIAM10" }));
  assert.equal(ticket.draft?.freeDelivery, false);
});

test("ticket: with no code, the pad says how much more reaches the nearest one", () => {
  const { backend } = makeBackend();
  const ticket = emptyTicket();
  const quote = (quantity: number, promoCode?: string) =>
    updateTicket(ticket, restaurantData, "quoteOrder", backend.quoteOrder({ items: [{ itemId: "com-tam-suon", quantity }], fulfillment: "pickup", promoCode }));
  quote(3);
  assert.deepEqual(ticket.draft?.nextPromo, { code: "GIAM10", perk: "giảm 10%", missing: 35000 });
  quote(4, "GIAM10");
  assert.equal(ticket.draft?.nextPromo, undefined, "a code already on it");
});

test("ticket: an order merged into a new one says where its dishes went", () => {
  const { backend } = makeBackend();
  const ticket = emptyTicket();
  const watched = watchBackend(backend, (method, result) => updateTicket(ticket, restaurantData, method, result));
  const first = watched.placeOrder({ items: [PHO], fulfillment: "pickup" }, MINH);
  assert.ok(first.ok);
  const merged = watched.placeOrder({ items: [PHO, PHO], fulfillment: "pickup" }, MINH, `Gộp từ đơn ${first.data.id}`);
  assert.ok(merged.ok);
  watched.cancelOrder(first.data.id, MINH.phone);
  const byId = (id: string) => ticket.orders.find((o) => o.id === id);
  assert.equal(byId(merged.data.id)?.mergedFrom, first.data.id);
  assert.equal(byId(first.data.id)?.mergedInto, merged.data.id);
  assert.equal(byId(first.data.id)?.status, "cancelled");
});

test("ticket: a quote that adds to a looked-up pending order says it replaces it", () => {
  const { backend } = makeBackend();
  const ticket = emptyTicket();
  const watched = watchBackend(backend, (method, result) => updateTicket(ticket, restaurantData, method, result));
  const first = watched.placeOrder({ items: [PHO], fulfillment: "pickup" }, MINH);
  assert.ok(first.ok);
  watched.getOrder(first.data.id, MINH.phone);
  const more = { items: [PHO, { itemId: "com-tam-suon", quantity: 3 }], fulfillment: "pickup" as const };
  watched.quoteOrder(more);
  assert.equal(ticket.draft?.replaces, first.data.id);
  watched.quoteOrder({ ...more, promoCode: "GIAM10" });
  assert.equal(ticket.draft?.promoCode, "GIAM10");
  assert.equal(ticket.draft?.replaces, first.data.id, "still, once the restaurant applies a code");
  watched.quoteOrder({ items: [{ itemId: "tra-tac", quantity: 1 }], fulfillment: "pickup" });
  assert.equal(ticket.draft?.replaces, undefined, "a separate order replaces nothing");
});

test("ticket: failed calls and read-only calls leave the pad alone", () => {
  const { backend } = makeBackend();
  const ticket = emptyTicket();
  updateTicket(ticket, restaurantData, "quoteOrder", backend.quoteOrder({ items: [{ itemId: "khong-co", quantity: 1 }], fulfillment: "pickup" }));
  updateTicket(ticket, restaurantData, "getMenu", backend.getMenu());
  updateTicket(ticket, restaurantData, "getOrder", backend.getOrder("BNM-9999", MINH.phone));
  assert.deepEqual(ticket, emptyTicket());
});

test("watchBackend reports each call with its result and keeps the backend's private state working", () => {
  const { backend } = makeBackend();
  const calls: string[] = [];
  const watched = watchBackend(backend, (method, result) => calls.push(`${method}:${(result as { ok: boolean }).ok}`));
  const placed = watched.placeOrder({ items: [PHO], fulfillment: "pickup" }, MINH);
  assert.ok(placed.ok);
  assert.ok(backend.getOrder(placed.data.id, MINH.phone).ok, "the order is in the real backend");
  assert.deepEqual(calls, ["placeOrder:true"]);
});

// ---------------------------------------------------------------- turn log

test("turnMetrics: cache hit over all prompt tokens, cost from the price table", () => {
  const metrics = turnMetrics(pricing, usage, 2_500, [{ method: "getMenu", ok: true }]);
  assert.equal(metrics.cacheHit, 0.898);
  assert.equal(metrics.costUsd, 0.000158, "(10 × 0.1 + 100 × 0.5 + 500 × 0.125 + 4,490 × 0.01) / 1M, to 6 places");
  assert.equal(turnMetrics(pricing, [], 10, []).cacheHit, 0, "a failed turn used nothing");
});

// ---------------------------------------------------------------- chat service

test("chat: a conversation keeps its session, its clock and its pad", async () => {
  const { chat, records, state } = service({}, restaurantClock("2026-12-02T20:52:00+07:00"));
  const first = await chat.chat(undefined, "  Chào quán  ");
  assert.equal(first.reply, "Dạ, 20:52");
  assert.equal(state.now, "2026-12-02T20:52:00+07:00");
  assert.ok(first.ticket.draft);
  const second = await chat.chat(first.sessionId, "đặt");
  assert.equal(second.sessionId, first.sessionId);
  assert.equal(second.turn.number, 2);
  assert.match(second.reply, /^Đã đặt BNM-/);
  assert.equal(second.ticket.draft, null);
  assert.equal(second.ticket.orders.length, 1);
  assert.deepEqual(second.turn.backend, [{ method: "quoteOrder", ok: true }, { method: "placeOrder", ok: true }]);
  assert.equal(second.limits.turnsLeft, 28);
  assert.deepEqual(records.map((r) => [r.turn, r.sessionTurns]), [[1, 1], [2, 2]]);
  assert.equal(records[1]?.sessionCostUsd, Math.round(2 * first.turn.costUsd * 1e6) / 1e6);
});

test("chat: the reply's ticket is a copy the caller cannot change", async () => {
  const { chat } = service();
  const first = await chat.chat(undefined, "Chào");
  first.ticket.draft = null;
  const second = await chat.chat(first.sessionId, "Chào");
  assert.ok(second.ticket.draft);
});

test("chat: an order placed in one conversation can be looked up from another", async () => {
  const { chat } = service();
  const placed = await chat.chat(undefined, "đặt");
  const id = placed.reply.replace("Đã đặt ", "");
  const other = await chat.chat(undefined, `tra ${id}`);
  assert.equal(other.reply, "pending");
  assert.equal(other.ticket.orders[0]?.id, id);
  assert.equal(placed.ticket.orders.length, 1);
});

test("chat: messages must be text of 1 to maxMessageChars characters", async () => {
  const { chat } = service({ maxMessageChars: 10 });
  await rejects(chat.chat(undefined, ""), "invalid_message");
  await rejects(chat.chat(undefined, "   "), "invalid_message");
  await rejects(chat.chat(undefined, 42), "invalid_message");
  await rejects(chat.chat(undefined, "x".repeat(11)), "invalid_message");
  assert.equal(chat.openSessions, 0, "a refused first message opens nothing");
});

test("chat: unknown, malformed and closed session ids are not found", async () => {
  const { chat } = service();
  await rejects(chat.chat("not-a-uuid", "Chào"), "session_not_found");
  await rejects(chat.chat("2b1f0c56-0f5e-4d5b-9b55-6b3a9c1d7e10", "Chào"), "session_not_found");
  const { sessionId } = await chat.chat(undefined, "Chào");
  await chat.end(sessionId);
  await rejects(chat.chat(sessionId, "Chào"), "session_not_found");
  assert.ok(closed.includes(`web-${sessionId}`), "the agent was closed");
});

test("chat: a second message while the first is being answered is refused", async () => {
  const { chat } = service();
  const { sessionId } = await chat.chat(undefined, "Chào");
  const first = chat.chat(sessionId, "Chào");
  await rejects(chat.chat(sessionId, "Chào nữa"), "session_busy");
  await first;
});

test("chat: the turn limit ends the conversation, and the reply says so", async () => {
  const { chat } = service({ maxTurns: 2 });
  const first = await chat.chat(undefined, "Chào");
  assert.equal(first.ended, false);
  const second = await chat.chat(first.sessionId, "Chào");
  assert.equal(second.ended, true);
  assert.equal(second.limits.turnsLeft, 0);
  await rejects(chat.chat(first.sessionId, "Chào"), "limit_reached");
  assert.ok(closed.includes(`web-${first.sessionId}`), "its agent is closed at once");
  assert.equal(chat.openSessions, 0, "and its slot is free");
});

// ---------------------------------------------------------------- suggested replies

/** Suggests "Đúng rồi" after every reply, once `release` is called (or at once). */
function suggester(wait = false) {
  const inputs: Parameters<NonNullable<ChatServiceOptions["suggest"]>>[0][] = [];
  const aborted: boolean[] = [];
  let release = () => {};
  const suggest: ChatServiceOptions["suggest"] = async (input, signal) => {
    inputs.push(input);
    if (wait) await new Promise<void>((resolve) => (release = resolve));
    aborted.push(signal.aborted);
    return { suggestions: [{ label: "Đúng rồi", text: "Đúng rồi" }], usage };
  };
  return { suggest, inputs, aborted, release: () => release() };
}

test("suggestions: written after the reply, for the latest turn only, and paid for", async () => {
  const s = suggester();
  const { chat, records } = service({}, () => LUNCH, undefined, s.suggest);
  const first = await chat.chat(undefined, "Chào");
  assert.deepEqual(first.suggestions, [{ label: "Đúng rồi", text: "Đúng rồi" }], "written in time, they come with the reply");
  assert.deepEqual(await chat.suggestions(first.sessionId, 1), [{ label: "Đúng rồi", text: "Đúng rồi" }]);
  assert.deepEqual(s.inputs[0].exchanges, [{ customer: "Chào", reply: "Dạ, 11:30" }]);
  assert.ok(s.inputs[0].ticket.draft, "the pad goes with them");
  await chat.chat(first.sessionId, "Thêm");
  assert.deepEqual(await chat.suggestions(first.sessionId, 1), [], "turn 1 was answered already");
  assert.equal(s.inputs[1].exchanges.length, 2, "they read the conversation so far");
  const logged = records.filter((r) => r.part === "suggestions");
  assert.equal(logged.length, 2, "each is a line of its own in the turn log");
  const reply = turnMetrics(pricing, usage, 0, []).costUsd;
  assert.ok(Math.abs(logged[1].sessionCostUsd - 4 * reply) < 1e-6, "and counts against the conversation's budget");
});

test("suggestions: a card number never reaches the second model", async () => {
  const s = suggester();
  const { chat } = service({}, () => LUNCH, undefined, s.suggest);
  await chat.chat(undefined, "Thẻ của mình 4111 1111 1111 1111 nhé");
  assert.ok(!/4111/.test(s.inputs[0].exchanges[0].customer));
});

test("suggestions: a new message stops the ones still being written; an ended conversation gets none", async () => {
  const s = suggester(true);
  const { chat } = service({ maxTurns: 2 }, () => LUNCH, undefined, s.suggest);
  const first = await chat.chat(undefined, "Chào");
  assert.equal(first.suggestions, undefined, "too slow: the reply goes without them");
  const pending = chat.suggestions(first.sessionId, 1);
  const second = await chat.chat(first.sessionId, "Chào");
  s.release();
  assert.deepEqual(await pending, [], "the customer already answered");
  assert.deepEqual(s.aborted, [true]);
  assert.equal(second.ended, true);
  assert.equal(s.inputs.length, 1, "nothing is suggested after the last reply");
});

test("suggestions: a suggester that fails suggests nothing; without one there are none", async () => {
  const { chat } = service({}, () => LUNCH, undefined, async () => {
    throw new Error("overloaded");
  });
  const { sessionId } = await chat.chat(undefined, "Chào");
  assert.deepEqual(await chat.suggestions(sessionId, 1), []);
  const plain = service().chat;
  const other = await plain.chat(undefined, "Chào");
  assert.deepEqual(await plain.suggestions(other.sessionId, 1), []);
  await rejects(plain.suggestions("2b1f0c56-0f5e-4d5b-9b55-6b3a9c1d7e10", 1), "session_not_found");
});

test("chat: the cost limit ends the conversation", async () => {
  const { chat } = service({ maxCostUsd: 0.0001 });
  const first = await chat.chat(undefined, "Chào");
  assert.ok(first.turn.costUsd > 0.0001);
  assert.equal(first.ended, true);
  assert.equal(first.limits.costLeftUsd, 0);
  await rejects(chat.chat(first.sessionId, "Chào"), "limit_reached");
});

test("chat: a failing agent is logged with its error and the customer gets a plain message", async () => {
  const { chat, records } = service();
  const { sessionId } = await chat.chat(undefined, "Chào");
  await rejects(chat.chat(sessionId, "lỗi"), "agent_error");
  assert.equal(records.at(-1)?.error, "model overloaded");
  assert.equal(records.at(-1)?.costUsd, 0);
  const next = await chat.chat(sessionId, "Chào");
  assert.equal(next.turn.number, 2, "the failed turn is not counted");
});

test("chat: a first message that fails leaves no conversation behind", async () => {
  const { chat } = service();
  await rejects(chat.chat(undefined, "lỗi"), "agent_error");
  assert.equal(chat.openSessions, 0);
});

test("chat: a turn that fails part-way still counts what it spent", async () => {
  const { chat, records } = service();
  const { sessionId } = await chat.chat(undefined, "Chào");
  await rejects(chat.chat(sessionId, "dở dang"), "agent_error");
  const failed = records.at(-1)!;
  assert.equal(failed.error, "aborted");
  assert.ok(failed.costUsd > 0);
  assert.equal(failed.sessionCostUsd, Math.round(2 * failed.costUsd * 1e6) / 1e6, "added to the conversation's cost");
});

test("chat: the same message id again gets the same reply, never a second turn", async () => {
  const { chat, records } = service();
  const { sessionId } = await chat.chat(undefined, "Chào");
  const first = chat.chat(sessionId, "chậm", { messageId: "m-1" });
  const again = chat.chat(sessionId, "chậm", { messageId: "m-1" }); // a retry while the reply is on its way
  assert.equal(await again, await first);
  assert.equal((await chat.chat(sessionId, "chậm", { messageId: "m-1" })).turn.number, 2, "and after it");
  assert.equal(records.length, 2);
  await rejects(chat.chat(sessionId, "lỗi", { messageId: "m-2" }), "agent_error");
  await rejects(chat.chat(sessionId, "lỗi", { messageId: "m-2" }), "agent_error");
  assert.equal(records.length, 4, "a failed message is run again when retried");
});

test("chat: a customer who leaves during the first reply can come back for it; otherwise it closes soon", async () => {
  const { chat, advance, records } = service();
  const gone = new AbortController();
  const pending = chat.chat(undefined, "đặt", { messageId: "first", signal: gone.signal });
  gone.abort(); // a reload while an order is being placed
  const placed = await pending;
  const again = await chat.chat(undefined, "đặt", { messageId: "first" }); // the page sends it again
  assert.equal(again.sessionId, placed.sessionId);
  assert.equal(again.reply, placed.reply);
  assert.equal(records.length, 1, "one turn, so one order");
  advance(5 * 60_000);
  assert.equal(await chat.sweep(), 0, "claimed: it lives to the idle limit");

  const left = new AbortController();
  const lost = chat.chat(undefined, "Chào", { messageId: "second", signal: left.signal });
  left.abort();
  await lost;
  assert.equal(chat.openSessions, 2);
  advance(3 * 60_000);
  assert.equal(await chat.sweep(), 1, "unclaimed: closed after two minutes");
  assert.equal(chat.openSessions, 1);
});

test("chat: an agent that fails to close does not fail the request", async () => {
  const { state, backend } = makeBackend();
  const chat = new ChatService({
    createAgent: (ctx) => ({
      ...scriptedAgent(ctx),
      close: async () => {
        throw new Error("ENOTEMPTY");
      },
    }),
    backend,
    state,
    clock: () => LUNCH,
    pricing,
    turnLog: { write: () => undefined },
  });
  const { sessionId } = await chat.chat(undefined, "Chào");
  await chat.end(sessionId);
  assert.equal(chat.openSessions, 0);
});

test("chat: a failing turn log does not turn a good reply into an error", async () => {
  const { chat } = service({}, () => LUNCH, () => {
    throw new Error("ENOSPC");
  });
  const reply = await chat.chat(undefined, "Chào");
  assert.equal(reply.reply, "Dạ, 11:30");
});

test("chat: all conversations together stop at the daily budget, and start again the next day", async () => {
  const { chat, advance } = service({ maxDailyCostUsd: 0.0002 });
  const a = await chat.chat(undefined, "Chào");
  await chat.chat(a.sessionId, "Chào");
  await rejects(chat.chat(undefined, "Chào"), "budget_reached");
  await rejects(chat.chat(a.sessionId, "Chào"), "budget_reached");
  advance(24 * 3_600_000);
  assert.ok(await chat.chat(a.sessionId, "Chào"));
});

test("chat: one client may open only so many conversations an hour; others are not affected", async () => {
  const { chat, advance } = service({ maxNewPerClientPerHour: 2 });
  const first = await chat.chat(undefined, "Chào", { client: "10.0.0.1" });
  await chat.chat(undefined, "Chào", { client: "10.0.0.1" });
  await rejects(chat.chat(undefined, "Chào", { client: "10.0.0.1" }), "rate_limited");
  assert.ok(await chat.chat(undefined, "Chào", { client: "10.0.0.2" }), "another client");
  assert.ok(await chat.chat(first.sessionId, "Chào", { client: "10.0.0.1" }), "continuing is not opening");
  advance(61 * 60_000);
  assert.ok(await chat.chat(undefined, "Chào", { client: "10.0.0.1" }));
});

test("chat: ending a conversation mid-reply closes its agent; shutdown waits for replies first", async () => {
  const { chat } = service();
  const { sessionId } = await chat.chat(undefined, "Chào");
  const pending = chat.chat(sessionId, "chậm");
  await chat.end(sessionId);
  assert.ok(closed.includes(`web-${sessionId}`));
  assert.equal(chat.openSessions, 0);
  await pending.catch(() => undefined);

  const other = await chat.chat(undefined, "Chào");
  const reply = chat.chat(other.sessionId, "chậm");
  await chat.closeAll(2_000);
  assert.equal((await reply).reply, "Dạ, 11:30", "the reply in progress finished before the agent closed");
  assert.equal(chat.openSessions, 0);
});

test("chat: past maxSessions, idle conversations are closed to make room, busy ones are not", async () => {
  const { chat, advance } = service({ maxSessions: 2, idleMinutes: 30 });
  const a = await chat.chat(undefined, "Chào");
  await chat.chat(undefined, "Chào");
  await rejects(chat.chat(undefined, "Chào"), "too_many_sessions");
  advance(31 * 60_000);
  const c = await chat.chat(undefined, "Chào");
  assert.ok(c.sessionId);
  assert.equal(chat.openSessions, 1);
  await rejects(chat.chat(a.sessionId, "Chào"), "session_not_found");
});

test("sweep closes only conversations idle past the limit", async () => {
  const { chat, advance } = service({ idleMinutes: 30 });
  const old = await chat.chat(undefined, "Chào");
  advance(20 * 60_000);
  const recent = await chat.chat(undefined, "Chào");
  advance(15 * 60_000);
  assert.equal(await chat.sweep(), 1);
  await rejects(chat.chat(old.sessionId, "Chào"), "session_not_found");
  assert.ok(await chat.chat(recent.sessionId, "Chào"));
});

// ---------------------------------------------------------------- http

async function http(t: { after: (fn: () => void) => void }) {
  const webRoot = await mkdtemp(join(tmpdir(), "bnm-web-"));
  await writeFile(join(webRoot, "index.html"), "<!doctype html><title>Bếp</title>");
  await writeFile(join(webRoot, "app.js"), "console.log(1)");
  const { chat } = service({}, () => LUNCH, undefined, suggester().suggest);
  const server = createHttpServer({
    chat,
    webRoot,
    fontRoot: webRoot,
    status: () => restaurantView(restaurantData, LUNCH),
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const post = (body: unknown, headers: Record<string, string> = { "content-type": "application/json" }) =>
    fetch(`${base}/api/chat`, { method: "POST", headers, body: typeof body === "string" ? body : JSON.stringify(body) });
  return { base, post };
}

test("http: POST /api/chat starts and continues a conversation", async (t) => {
  const { post } = await http(t);
  const first = await post({ message: "Chào" });
  assert.equal(first.status, 200);
  assert.equal(first.headers.get("cache-control"), "no-store");
  const body = (await first.json()) as { sessionId: string; reply: string };
  assert.equal(body.reply, "Dạ, 11:30");
  const second = await post({ sessionId: body.sessionId, message: "đặt" });
  assert.equal(second.status, 200);
});

test("http: GET /api/chat/:id/suggestions?turn=N waits for that turn's suggested replies", async (t) => {
  const { post, base } = await http(t);
  const { sessionId } = (await (await post({ message: "Chào" })).json()) as { sessionId: string };
  const ready = await fetch(`${base}/api/chat/${sessionId}/suggestions?turn=1`);
  assert.equal(ready.status, 200);
  assert.deepEqual(await ready.json(), { turn: 1, suggestions: [{ label: "Đúng rồi", text: "Đúng rồi" }] });
  assert.deepEqual(await (await fetch(`${base}/api/chat/${sessionId}/suggestions?turn=2`)).json(), { turn: 2, suggestions: [] });
  assert.equal((await fetch(`${base}/api/chat/${sessionId}/suggestions?turn=x`)).status, 400);
  assert.equal((await fetch(`${base}/api/chat/2b1f0c56-0f5e-4d5b-9b55-6b3a9c1d7e10/suggestions?turn=1`)).status, 404);
});

test("http: errors map to status codes with a message for the customer", async (t) => {
  const { post, base } = await http(t);
  const cases: [Response, number, string][] = [
    [await post({ message: "" }), 400, "invalid_message"],
    [await post({ sessionId: "2b1f0c56-0f5e-4d5b-9b55-6b3a9c1d7e10", message: "Chào" }), 404, "session_not_found"],
    [await post("{nope"), 400, "invalid_json"],
    [await post("[]"), 400, "invalid_json"],
    [await post({ message: "Chào" }, { "content-type": "text/plain" }), 415, "json_required"],
    [await post({ message: "x".repeat(20_000) }), 413, "body_too_large"],
    [await fetch(`${base}/api/nothing`), 404, "not_found"],
  ];
  for (const [response, status, code] of cases) {
    assert.equal(response.status, status, code);
    assert.equal(((await response.json()) as { error: string }).error, code);
  }
});

test("http: a request line that is not a URL gets 400 and the server keeps serving", async (t) => {
  const { base } = await http(t);
  const { port } = new URL(base);
  const answer = await new Promise<string>((resolve, reject) => {
    const socket = connect(Number(port), "127.0.0.1", () => socket.end("GET //[ HTTP/1.1\r\nHost: x\r\n\r\n"));
    let data = "";
    socket.on("data", (chunk) => (data += chunk));
    socket.on("end", () => resolve(data));
    socket.on("error", reject);
  });
  assert.match(answer, /^HTTP\/1\.1 400/);
  assert.equal((await fetch(`${base}/api/health`)).status, 200);
});

test("http: DELETE ends a conversation; health counts open ones", async (t) => {
  const { post, base } = await http(t);
  const { sessionId } = (await (await post({ message: "Chào" })).json()) as { sessionId: string };
  assert.deepEqual(await (await fetch(`${base}/api/health`)).json(), { ok: true, sessions: 1 });
  const ended = await fetch(`${base}/api/chat/${sessionId}`, { method: "DELETE" });
  assert.equal(ended.status, 204);
  assert.deepEqual(await (await fetch(`${base}/api/health`)).json(), { ok: true, sessions: 0 });
});

test("http: the page and its files, with security headers; nothing outside the web folder", async (t) => {
  const { base } = await http(t);
  const page = await fetch(`${base}/`);
  assert.equal(page.status, 200);
  assert.equal(page.headers.get("content-type"), "text/html; charset=utf-8");
  assert.match(page.headers.get("content-security-policy") ?? "", /default-src 'self'/);
  assert.equal(page.headers.get("x-content-type-options"), "nosniff");
  assert.equal((await fetch(`${base}/app.js`)).headers.get("content-type"), "text/javascript; charset=utf-8");
  for (const path of ["/../package.json", "/%2e%2e/package.json", "/..%2f.env", "/%E0%A4%A", "/missing.js", "/index.txt"]) {
    assert.equal((await fetch(`${base}${path}`)).status, 404, path);
  }
  assert.equal((await fetch(`${base}/`, { method: "PUT" })).status, 405);
  const restaurant = await fetch(`${base}/api/restaurant`);
  assert.equal(restaurant.status, 200);
  assert.equal((await restaurant.json()).menu.length, restaurantData.menu.length);
});

test("the restaurant view: the menu as printed, prices from the data, nothing internal", () => {
  const view = restaurantView(restaurantData, LUNCH);
  assert.equal(view.localTime, "11:30");
  assert.equal(view.acceptingOrders, true);
  assert.equal(restaurantView(restaurantData, "2026-12-02T21:15:00+07:00").acceptingOrders, false);

  const pho = view.menu.find((item) => item.id === "pho-bo");
  assert.deepEqual(pho?.prices, [
    { size: "Vừa", price: 55000 },
    { size: "Lớn", price: 65000 },
  ]);
  assert.deepEqual(view.menu.find((item) => item.id === "tra-da")?.prices, [{ price: 5000 }]);
  assert.equal(view.menu.filter((item) => !item.available).length, restaurantData.menu.filter((item) => !item.available).length);
  // Aliases, options, allergens and promotion rules stay behind the tools: the agent answers those.
  assert.ok(view.menu.every((item) => !("aliases" in item) && !("options" in item) && !("allergens" in item)));
  assert.deepEqual(Object.keys(view.promotions[0]).sort(), ["code", "description"]);
});
