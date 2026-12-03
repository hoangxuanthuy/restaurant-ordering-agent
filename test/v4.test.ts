import type { Options, SDKMessage } from "@anthropic-ai/claude-agent-sdk";
import assert from "node:assert/strict";
import { existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { z } from "zod";
import { agentEnv, createV4Agent, type QueryFn } from "../agents/v4/agent";
import { ALLOWED_TOOLS, restaurantTools, TOOL_NAMES } from "../agents/v4/tools";
import { TOOLS } from "../agents/v3/tools";
import { makeContext } from "./support/fixtures";

const LOG_DIR = join(tmpdir(), `v4-test-logs-${process.pid}`);
process.env.AGENT_LOG_DIR = LOG_DIR;
test.after(() => rmSync(LOG_DIR, { recursive: true, force: true }));

const usage = (input: number, output: number) => ({
  "claude-haiku-5-5": { inputTokens: input, outputTokens: output, cacheReadInputTokens: 0, cacheCreationInputTokens: 0, webSearchRequests: 0, costUSD: 0, contextWindow: 0, maxOutputTokens: 0 },
});

type Result = { subtype?: string; result?: string; is_error?: boolean; input?: number; output?: number; session?: string; stop?: string };

const result = ({ subtype = "success", result = "", is_error = false, input = 100, output = 10, session = "s-1", stop = "end_turn" }: Result) =>
  ({
    type: "result",
    subtype,
    result,
    is_error,
    stop_reason: stop,
    session_id: session,
    num_turns: 1,
    duration_ms: 1,
    total_cost_usd: 0,
    modelUsage: usage(input, output),
  }) as unknown as SDKMessage;

/** A scripted `query()`: records the options of each call and yields the given messages (or throws). */
function fakeQuery(turns: (SDKMessage[] | Error)[]) {
  const calls: { prompt: string; options: Options }[] = [];
  const run = ((params: { prompt: string; options: Options }) => {
    calls.push(params);
    const messages = turns.shift() ?? [];
    return (async function* () {
      if (messages instanceof Error) throw messages;
      yield* messages;
    })();
  }) as unknown as QueryFn;
  return { run, calls };
}

test("v4 tools: same names and descriptions as v3, all allowed by name", () => {
  assert.deepEqual(TOOL_NAMES, TOOLS.map((t) => t.name));
  assert.deepEqual(ALLOWED_TOOLS, TOOL_NAMES.map((n) => `mcp__restaurant__${n}`));
  for (const t of restaurantTools(makeContext().backend)) {
    assert.equal(t.description, TOOLS.find((v3) => v3.name === t.name)!.description);
  }
});

test("v4 tools: quote_order goes to the backend; absent fields may be null or missing", async () => {
  const tools = restaurantTools(makeContext().backend);
  const quote = tools.find((t) => t.name === "quote_order")!;
  const args = { draft: { items: [{ item_id: "pho-bo", quantity: 2, size: "L", options: ["them-trung"], note: null }], fulfillment: "pickup", district: null } };
  const parsed = z.object(quote.inputSchema).parse(args);
  const out = await quote.handler(parsed as never, {});
  assert.equal(out.isError, false);
  assert.match((out.content[0] as { text: string }).text, /"total":146000/);
});

test("v4 tools: the schema takes null or missing for every absent field, options included", () => {
  const quote = restaurantTools(makeContext().backend).find((t) => t.name === "quote_order")!;
  const schema = z.object(quote.inputSchema);
  for (const absent of [null, undefined]) {
    const line = { item_id: "tra-tac", quantity: 1, size: absent, options: absent, note: absent };
    assert.ok(schema.safeParse({ draft: { items: [line], fulfillment: "pickup", district: absent, promo_code: absent } }).success, String(absent));
  }
  assert.ok(!schema.safeParse({ draft: { items: [], fulfillment: "pickup" } }).success, "an empty order is rejected before the backend");
});

test("v4 tools: backend errors come back flagged, so the model can correct itself", async () => {
  const quote = restaurantTools(makeContext().backend).find((t) => t.name === "quote_order")!;
  const args = z.object(quote.inputSchema).parse({ draft: { items: [{ item_id: "pho-ga-tan", quantity: 1, options: null }], fulfillment: "pickup" } });
  const out = await quote.handler(args as never, {});
  assert.equal(out.isError, true);
  assert.match((out.content[0] as { text: string }).text, /ITEM_NOT_FOUND/);
});

test("v4: the agent is locked down: no built-in tools, only the restaurant tools, no settings", async () => {
  const { run, calls } = fakeQuery([[result({ result: "Dạ chào anh" })]]);
  await createV4Agent(makeContext(), { query: run }).respond("Chào");
  const options = calls[0].options;
  assert.deepEqual(options.tools, []);
  assert.deepEqual(options.allowedTools, ALLOWED_TOOLS);
  assert.equal(options.permissionMode, "dontAsk");
  assert.deepEqual(options.settingSources, []);
  assert.match(String(options.systemPrompt), /Bếp Nhà Mình/);
  assert.ok(options.title, "a fixed title skips the SDK's title-generation call");
  // It runs outside this repo, with its own config directory.
  assert.ok(!resolve(options.cwd!).startsWith(resolve(import.meta.dirname, "..")));
  const configDir = options.env?.CLAUDE_CONFIG_DIR ?? "";
  assert.ok(existsSync(configDir) && resolve(configDir).startsWith(resolve(tmpdir())));
});

test("v4: only allowlisted variables reach the agent process", () => {
  const saved = { ...process.env };
  try {
    Object.assign(process.env, { ANTHROPIC_API_KEY: "test-key", CLAUDE_CODE_SESSION_ID: "parent", CLAUDE_CODE_MESSAGING_TOKEN: "secret", ANTHROPIC_MODEL: "other" });
    const env = agentEnv("/tmp/x");
    assert.equal(env.ANTHROPIC_API_KEY, "test-key");
    assert.equal(env.CLAUDE_CONFIG_DIR, "/tmp/x");
    for (const leaked of ["CLAUDE_CODE_SESSION_ID", "CLAUDE_CODE_MESSAGING_TOKEN", "ANTHROPIC_MODEL"]) assert.equal(env[leaked], undefined, leaked);
  } finally {
    process.env = saved;
  }
});

test("v4: later turns resume the session, and usage is reported per turn", async () => {
  const { run, calls } = fakeQuery([
    [result({ result: "Dạ có ạ", input: 1000, output: 50, session: "abc" })],
    [result({ result: "Dạ vâng", input: 2500, output: 80, session: "abc" })],
  ]);
  const agent = createV4Agent(makeContext(), { query: run });
  const first = await agent.respond("Có phở không?");
  const second = await agent.respond("Cho 2 tô");
  assert.equal(calls[0].options.resume, undefined);
  assert.equal(calls[1].options.resume, "abc");
  assert.equal(first.usage[0].inputTokens, 1000);
  // The SDK reports running totals across the resumed session: only the difference is new.
  assert.equal(second.usage[0].inputTokens, 1500);
  assert.equal(second.usage[0].outputTokens, 30);
});

test("v4: step limit and errors become polite replies; setup errors fail loudly", async () => {
  const cases: [SDKMessage[], RegExp][] = [
    [[result({ subtype: "error_max_turns" })], /kiểm tra thêm/],
    [[result({ subtype: "error_during_execution", is_error: true })], /nhắn lại/],
    [[result({ result: "   " })], /nhắn lại/],
    [[result({ result: "Dạ quán có phở bò, phở gà, bún b", stop: "max_tokens" })], /nhắn lại/],
    [[result({ result: "", stop: "refusal" })], /không hỗ trợ/],
  ];
  for (const [messages, expected] of cases) {
    const { run } = fakeQuery([messages]);
    assert.match((await createV4Agent(makeContext(), { query: run }).respond("alo")).reply, expected);
  }
  // A refusal arrives flagged invalid_request (seen live on a base64-encoded instruction).
  const refused = { type: "assistant", error: "invalid_request", message: { id: "m", content: [] } } as unknown as SDKMessage;
  const { run: refusal } = fakeQuery([[refused, result({ is_error: true, result: "", stop: "refusal" })]]);
  assert.match((await createV4Agent(makeContext(), { query: refusal }).respond("alo")).reply, /không hỗ trợ/);
  const invalid = fakeQuery([[refused, result({ is_error: true, result: "Bad request" })]]);
  await assert.rejects(createV4Agent(makeContext(), { query: invalid.run }).respond("alo"), /invalid_request/);
  const auth = { type: "assistant", error: "authentication_failed", message: { id: "m", content: [] } } as unknown as SDKMessage;
  const { run } = fakeQuery([[auth, result({ is_error: true, result: "Invalid API key" })]]);
  await assert.rejects(createV4Agent(makeContext(), { query: run }).respond("alo"), /authentication_failed/);
  const { run: empty } = fakeQuery([[]]);
  await assert.rejects(createV4Agent(makeContext(), { query: empty }).respond("alo"), /without a result/);
});

test("v4: an all-zero usage report (crashed query) does not make the next turn count everything again", async () => {
  const { run } = fakeQuery([
    [result({ result: "Dạ", input: 30_000, session: "abc" })],
    [result({ subtype: "error_during_execution", is_error: true, input: 0, output: 0, session: "abc" })],
    [result({ result: "Dạ vâng", input: 40_000, output: 20, session: "abc" })],
  ]);
  const agent = createV4Agent(makeContext(), { query: run });
  await agent.respond("1");
  assert.deepEqual((await agent.respond("2")).usage, []);
  assert.equal((await agent.respond("3")).usage[0].inputTokens, 10_000);
});

test("v4: a process crash mid-conversation apologises with the hotline; on the first turn it fails loudly", async () => {
  const { run } = fakeQuery([[result({ result: "Dạ" })], new Error("Claude Code process exited with code 1")]);
  const agent = createV4Agent(makeContext(), { query: run });
  await agent.respond("1");
  assert.match((await agent.respond("2")).reply, /028 3812 3456/);
  const { run: broken } = fakeQuery([new Error("spawn ENOENT")]);
  await assert.rejects(createV4Agent(makeContext(), { query: broken }).respond("1"), /ENOENT/);
});

test("v4: a turn that fails after the model answered still reports what the model used", async () => {
  const streamed = {
    type: "assistant",
    message: { id: "m1", model: "claude-haiku-5-5", content: [], usage: { input_tokens: 3, output_tokens: 40, cache_creation_input_tokens: 500, cache_read_input_tokens: 4_000 } },
  } as unknown as SDKMessage;
  const run = (() =>
    (async function* () {
      yield streamed;
      throw new Error("The operation was aborted");
    })()) as unknown as QueryFn;
  await assert.rejects(createV4Agent(makeContext(), { query: run }).respond("1"), (error: Error & { usage?: { outputTokens: number; cacheReadInputTokens?: number }[] }) => {
    assert.deepEqual(error.usage?.map((u) => [u.outputTokens, u.cacheReadInputTokens]), [[40, 4_000]]);
    return true;
  });
});

test("v4: close() aborts the turn in flight, so it cannot act after the eval gave up", async () => {
  const { run, calls } = fakeQuery([[result({ result: "Dạ" })]]);
  const agent = createV4Agent(makeContext(), { query: run });
  await agent.respond("1");
  await agent.close!();
  assert.equal(calls[0].options.abortController?.signal.aborted, true);
});
