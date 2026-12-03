import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { type Options, type SDKMessage, SYSTEM_PROMPT_DYNAMIC_BOUNDARY } from "@anthropic-ai/claude-agent-sdk";
import type { QueryFn } from "../agents/v4/agent";
import { infoFor } from "../agents/v5/agent";
import { buildV5SystemPrompt } from "../agents/v5/prompt";
import { createV6Agent } from "../agents/v6/agent";
import { createV7Agent } from "../agents/v7/agent";
import { buildV7SystemPrompt } from "../agents/v7/prompt";
import { LATE, LUNCH, makeContext } from "./support/fixtures";

const LOG_DIR = mkdtempSync(join(tmpdir(), "v7-test-"));
process.env.AGENT_LOG_DIR = LOG_DIR;
test.after(() => rmSync(LOG_DIR, { recursive: true, force: true }));

const promptAt = (now: string) => buildV7SystemPrompt(infoFor(makeContext(now)));

test("v7 prompt: the part before the boundary is the same at any time, open or closed", () => {
  const [lunch, boundary, clock] = promptAt(LUNCH);
  for (const now of ["2026-12-02T07:00:00+07:00", "2026-12-02T20:52:00+07:00", LATE]) {
    const [stable, marker, later] = promptAt(now);
    assert.equal(marker, SYSTEM_PROMPT_DYNAMIC_BOUNDARY);
    assert.equal(stable, lunch, `cached once, shared by every conversation (${now})`);
    assert.notEqual(later, clock);
    assert.match(later, /^<now>/);
  }
  assert.equal(boundary, SYSTEM_PROMPT_DYNAMIC_BOUNDARY);
  assert.doesNotMatch(lunch, /<now>|11:30/);
});

test("v7 prompt: v5's sections, word for word, with only the clock moved after the boundary", () => {
  for (const now of [LUNCH, LATE]) {
    const ctx = makeContext(now);
    const [stable, , clock] = buildV7SystemPrompt(infoFor(ctx));
    const v5 = buildV5SystemPrompt(infoFor(ctx));
    assert.deepEqual(`${stable}\n\n${clock}`.split("\n\n").sort(), v5.split("\n\n").sort(), "the same paragraphs, none added or dropped");
    assert.ok(v5.includes(clock), "the clock block is v5's own text");
  }
});

/** A stand-in for the SDK's query() that records the options it was given and answers at once. */
function recordingQuery() {
  const seen: Options[] = [];
  const run = async function* ({ options }: { options: Options }) {
    seen.push(options);
    yield { type: "result", subtype: "success", result: "Dạ", is_error: false, stop_reason: "end_turn", session_id: "s", num_turns: 1, modelUsage: {} } as unknown as SDKMessage;
  };
  return { run: run as unknown as QueryFn, seen };
}

test("v7 agent: sends the split prompt at low effort; v6 keeps one block at medium", async () => {
  const v7 = recordingQuery();
  await createV7Agent(makeContext(), { query: v7.run }).respond("Chào quán");
  const [options] = v7.seen;
  assert.equal(options?.effort, "low");
  assert.ok(Array.isArray(options?.systemPrompt));
  assert.equal((options?.systemPrompt as string[])[1], SYSTEM_PROMPT_DYNAMIC_BOUNDARY);

  const v6 = recordingQuery();
  await createV6Agent(makeContext(), { query: v6.run }).respond("Chào quán");
  assert.equal(v6.seen[0]?.effort, "medium");
  assert.equal(typeof v6.seen[0]?.systemPrompt, "string");
});

test("v7 agent: AGENT_EFFORT still overrides the low default", async (t) => {
  process.env.AGENT_EFFORT = "medium";
  t.after(() => delete process.env.AGENT_EFFORT);
  const { run, seen } = recordingQuery();
  await createV7Agent(makeContext(), { query: run }).respond("Chào quán");
  assert.equal(seen[0]?.effort, "medium");
});
