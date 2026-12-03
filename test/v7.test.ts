import assert from "node:assert/strict";
import { test } from "node:test";
import { SYSTEM_PROMPT_DYNAMIC_BOUNDARY } from "@anthropic-ai/claude-agent-sdk";
import { infoFor } from "../agents/v5/agent";
import { buildV5SystemPrompt } from "../agents/v5/prompt";
import { buildV7SystemPrompt } from "../agents/v7/prompt";
import { LATE, LUNCH, makeContext } from "./support/fixtures";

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
