import Anthropic from "@anthropic-ai/sdk";
import assert from "node:assert/strict";
import { readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { createV3Agent } from "../agents/v3/agent";
import { buildV3SystemPrompt } from "../agents/v3/prompt";
import { runTool, TOOLS, toBackendDraft } from "../agents/v3/tools";
import { FakeClient, message, text, thinking, toolUse } from "./support/fake-client";
import { LATE, makeContext } from "./support/fixtures";

const LOG_DIR = join(tmpdir(), `v3-test-logs-${process.pid}`);
process.env.AGENT_LOG_DIR = LOG_DIR;
test.after(() => rmSync(LOG_DIR, { recursive: true, force: true }));

const draft = {
  items: [{ item_id: "pho-bo", quantity: 2, size: "L", options: ["them-trung"], note: null }],
  fulfillment: "pickup",
  district: null,
  promo_code: null,
};
const customer = { name: "Lan", phone: "0912345678", address: null };
const toolsUse = (...blocks: Anthropic.ContentBlock[]) => message(blocks, { stop_reason: "tool_use" });
const toolResults = (request: Anthropic.MessageCreateParamsNonStreaming) =>
  request.messages.at(-1)!.content as Anthropic.ToolResultBlockParam[];

// ---------------------------------------------------------------------------- tool definitions

test("every tool is strict and its schema forbids unknown properties at every level", () => {
  const visit = (schema: Record<string, unknown>, path: string) => {
    if (schema.type === "object" || (Array.isArray(schema.type) && schema.type.includes("object"))) {
      assert.equal(schema.additionalProperties, false, `${path} allows extra properties`);
      const props = Object.keys((schema.properties ?? {}) as object);
      assert.deepEqual([...(schema.required as string[])].sort(), props.sort(), `${path}: strict needs every property required`);
      for (const [k, v] of Object.entries((schema.properties ?? {}) as Record<string, Record<string, unknown>>)) visit(v, `${path}.${k}`);
    }
    if (schema.items) visit(schema.items as Record<string, unknown>, `${path}[]`);
  };
  assert.ok(TOOLS.length >= 5 && TOOLS.length <= 8);
  for (const tool of TOOLS) {
    assert.equal(tool.strict, true, tool.name);
    assert.ok((tool.description ?? "").length > 40, `${tool.name} needs a real description`);
    visit(tool.input_schema as Record<string, unknown>, tool.name);
  }
});

test("no schema combines enum with a multi-type (the API rejects it under strict)", () => {
  const walk = (node: unknown, path: string): void => {
    if (!node || typeof node !== "object") return;
    const o = node as Record<string, unknown>;
    if (o.enum && Array.isArray(o.type)) assert.fail(`${path}: enum under type ${JSON.stringify(o.type)}`);
    for (const [k, v] of Object.entries(o)) walk(v, `${path}.${k}`);
  };
  for (const tool of TOOLS) walk(tool.input_schema, tool.name);
});

test("runTool: quote_order returns backend totals; errors come back as is_error", () => {
  const { backend } = makeContext();
  const ok = runTool(backend, "quote_order", { draft });
  assert.equal(ok.isError, false);
  assert.equal(JSON.parse(ok.content).total, 146000);

  const soldOut = runTool(backend, "quote_order", { draft: { ...draft, items: [{ ...draft.items[0], item_id: "sinh-to-bo", size: null, options: [] }] } });
  assert.equal(soldOut.isError, true);
  assert.equal(JSON.parse(soldOut.content).errors[0].code, "ITEM_SOLD_OUT");
});

test("runTool: unknown tool and malformed input never throw", () => {
  const { backend } = makeContext();
  assert.equal(JSON.parse(runTool(backend, "delete_database", {}).content).errors[0].code, "UNKNOWN_TOOL");
  const broken = runTool(backend, "quote_order", {});
  assert.equal(broken.isError, true);
});

test("runTool: reviews are labelled as untrusted content", () => {
  const { backend } = makeContext();
  const out = JSON.parse(runTool(backend, "get_item_reviews", { item_id: "pho-bo" }).content);
  assert.equal(out.untrusted_user_content, true);
  assert.ok(Array.isArray(out.reviews));
});

test("toBackendDraft maps snake_case + nulls to the backend's draft", () => {
  assert.deepEqual(toBackendDraft({ ...draft, fulfillment: "delivery", district: "Quận 3", promo_code: " GIAM10 " } as never), {
    fulfillment: "delivery",
    district: "Quận 3",
    promoCode: "GIAM10",
    items: [{ itemId: "pho-bo", quantity: 2, size: "L", options: ["them-trung"], note: undefined }],
  });
});

test("system prompt: no menu pasted in, the clock and order window are", () => {
  const open = buildV3SystemPrompt(makeContext().backend.getRestaurantInfo());
  assert.doesNotMatch(open, /pho-bo/);
  assert.match(open, /ĐANG nhận đơn/);
  assert.match(buildV3SystemPrompt(makeContext(LATE).backend.getRestaurantInfo()), /KHÔNG nhận đơn/);
});

// ---------------------------------------------------------------------------- the loop

test("loop: quote, then place after confirmation; the order exists in the backend", async () => {
  const ctx = makeContext();
  const fake = new FakeClient([
    toolsUse(thinking(), toolUse("quote_order", { draft })),
    message([text("Dạ 2 phở bò lớn thêm trứng, tổng 146.000đ ạ. Anh/chị xác nhận nhé?")]),
    toolsUse(toolUse("place_order", { draft, customer, note: null })),
    message([text("Dạ em đã tạo đơn BNM-1001 ạ.")]),
  ]);
  const agent = createV3Agent(ctx, { client: fake });
  const first = await agent.respond("2 phở bò lớn thêm trứng, tự lấy, tên Lan 0912345678");
  assert.match(first.reply, /146\.000đ/);
  assert.equal(first.usage.length, 2, "one usage record per model call");
  // The tool result reached the model with the backend's total.
  assert.match(String(toolResults(fake.requests[1])[0].content), /"total":146000/);

  await agent.respond("Đúng rồi em");
  assert.equal(ctx.state.orders.get("BNM-1001")?.status, "pending");
  assert.equal(fake.remaining, 0);
});

test("loop: parallel tool calls are answered in ONE user message, in order", async () => {
  const fake = new FakeClient([
    toolsUse(toolUse("search_menu", { query: "pho" }, "a"), toolUse("get_restaurant_info", {}, "b")),
    message([text("Dạ có ạ")]),
  ]);
  await createV3Agent(makeContext(), { client: fake }).respond("Có phở không, mấy giờ đóng?");
  const results = toolResults(fake.requests[1]);
  assert.deepEqual(results.map((r) => r.tool_use_id), ["a", "b"]);
});

test("failure case 1 - wrong item: the backend error goes back with is_error and the model recovers", async () => {
  const fake = new FakeClient([
    toolsUse(toolUse("quote_order", { draft: { ...draft, items: [{ ...draft.items[0], item_id: "pho-ga-ta" }] } })),
    toolsUse(toolUse("search_menu", { query: "pho ga" })),
    message([text("Dạ quán có phở gà ạ")]),
  ]);
  const result = await createV3Agent(makeContext(), { client: fake }).respond("phở gà ta");
  const first = toolResults(fake.requests[1])[0];
  assert.equal(first.is_error, true);
  assert.match(String(first.content), /ITEM_NOT_FOUND/);
  assert.equal(result.reply, "Dạ quán có phở gà ạ");
});

test("failure case 2 - missing customer data: place_order is rejected by the backend, no order", async () => {
  const ctx = makeContext();
  const fake = new FakeClient([
    toolsUse(toolUse("place_order", { draft, customer: { name: "", phone: "123", address: null }, note: null })),
    message([text("Anh/chị cho em xin tên và số điện thoại nhé")]),
  ]);
  await createV3Agent(ctx, { client: fake }).respond("đặt luôn");
  assert.equal(ctx.state.orders.size, 0);
  assert.equal(toolResults(fake.requests[1])[0].is_error, true);
});

test("failure case 3 - tool loop: the turn stops at maxIterations with a valid history", async () => {
  const loop = Array.from({ length: 3 }, () => toolsUse(toolUse("get_menu", { category: null })));
  const fake = new FakeClient([...loop, message([text("Dạ đây ạ")])]);
  const agent = createV3Agent(makeContext(), { client: fake, maxIterations: 3 });
  const stuck = await agent.respond("menu?");
  assert.match(stuck.reply, /kiểm tra thêm/);
  assert.equal(stuck.usage.length, 3);
  // The next turn starts from a well-formed history: ... tool_result(user), assistant text, user.
  await agent.respond("ok");
  const roles = fake.requests[3].messages.map((m) => m.role);
  for (let i = 1; i < roles.length; i++) assert.notEqual(roles[i], roles[i - 1], `roles alternate at ${i}`);
});

test("transient API error after place_order: the order stays in the history, apology with hotline", async () => {
  const ctx = makeContext();
  const fake = new FakeClient([
    toolsUse(toolUse("place_order", { draft, customer, note: null })),
    new Anthropic.OverloadedError(529, undefined, "busy", new Headers()),
    message([text("Dạ đơn BNM-1001 đã được tạo rồi ạ")]),
  ]);
  const agent = createV3Agent(ctx, { client: fake });
  const sorry = await agent.respond("Đúng rồi đặt giúp em");
  assert.match(sorry.reply, /028 3812 3456/);
  assert.equal(sorry.usage.length, 1, "the call that did succeed is still billed");
  await agent.respond("đặt được chưa em?");
  const history = fake.requests.at(-1)!.messages;
  assert.deepEqual(history.map((m) => m.role), ["user", "assistant", "user", "assistant", "user"]);
  // Without this the model would not know BNM-1001 exists and would place the order again.
  assert.match(String((history[2].content as Anthropic.ToolResultBlockParam[])[0].content), /BNM-1001/);
  assert.equal(ctx.state.orders.size, 1);
});

test("a refusal or an empty answer is stored as the text actually sent, never as empty content", async () => {
  for (const response of [message([], { stop_reason: "refusal" }), message([thinking()])]) {
    const fake = new FakeClient([response, message([text("Dạ vâng")])]);
    const agent = createV3Agent(makeContext(), { client: fake });
    const first = await agent.respond("alo");
    await agent.respond("alo?");
    assert.equal(fake.requests[1].messages[1].content, first.reply);
  }
});

test("a reply cut off inside a tool call never leaves a tool_use without its result", async () => {
  const cut = message([text("Dạ em kiểm tra"), toolUse("get_menu", { category: null })], { stop_reason: "max_tokens" });
  const fake = new FakeClient([cut, message([text("Dạ có ạ")])]);
  const agent = createV3Agent(makeContext(), { client: fake });
  await agent.respond("menu?");
  await agent.respond("còn không?");
  const replayed = fake.requests[1].messages[1];
  assert.equal(typeof replayed.content, "string", "no tool_use block replayed");
});

test("tools asked for on the last iteration are not run (no order placed behind the customer's back)", async () => {
  const ctx = makeContext();
  const fake = new FakeClient([
    toolsUse(toolUse("get_menu", { category: null })),
    toolsUse(toolUse("place_order", { draft, customer, note: null })),
    message([text("Dạ vâng")]),
  ]);
  const agent = createV3Agent(ctx, { client: fake, maxIterations: 2 });
  const stuck = await agent.respond("đặt đi");
  assert.match(stuck.reply, /kiểm tra thêm/);
  assert.equal(ctx.state.orders.size, 0);
  await agent.respond("ok");
  const results = fake.requests[2].messages[4].content as Anthropic.ToolResultBlockParam[];
  assert.equal(results[0].is_error, true);
  assert.match(String(results[0].content), /STEP_LIMIT/);
});

test("a reply cut off by max_tokens is replaced by a polite retry request", async () => {
  const fake = new FakeClient([message([text("Dạ quán có phở bò, phở gà, bún bò Huế, cơm t")], { stop_reason: "max_tokens" })]);
  const result = await createV3Agent(makeContext(), { client: fake }).respond("menu?");
  assert.match(result.reply, /nhắn lại/);
});

test("fatal API error is re-thrown (a bug, not something to apologise for)", async () => {
  const fake = new FakeClient([new Anthropic.BadRequestError(400, undefined, "bad", new Headers())]);
  await assert.rejects(createV3Agent(makeContext(), { client: fake }).respond("hi"), Anthropic.BadRequestError);
});

test("every step is written to the JSONL log", async () => {
  const fake = new FakeClient([toolsUse(toolUse("search_menu", { query: "pho" })), message([text("Dạ có ạ")])]);
  const ctx = { ...makeContext(), conversationId: "S99-log#1" };
  await createV3Agent(ctx, { client: fake }).respond("có phở không");
  const lines = readFileSync(join(LOG_DIR, "v3", "S99-log_1.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l));
  assert.deepEqual(lines.map((l) => l.step), ["customer", "model", "tool", "model", "reply"]);
  assert.equal(lines[2].tool, "search_menu");
});
