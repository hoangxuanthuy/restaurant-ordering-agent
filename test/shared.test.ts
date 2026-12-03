import Anthropic from "@anthropic-ai/sdk";
import assert from "node:assert/strict";
import { test } from "node:test";
import { apologyFor, classifyApiError } from "../src/shared/api-errors";
import { agentEffort, agentModel, DEFAULT_MODEL } from "../src/shared/config";

const headers = new Headers();

test("classifyApiError: transient SDK errors are recognised by class, most specific first", () => {
  assert.deepEqual(classifyApiError(new Anthropic.RateLimitError(429, undefined, "slow down", headers)).kind, "rate_limited");
  assert.deepEqual(classifyApiError(new Anthropic.OverloadedError(529, undefined, "busy", headers)).kind, "overloaded");
  assert.deepEqual(classifyApiError(new Anthropic.InternalServerError(500, undefined, "boom", headers)).kind, "server_error");
  assert.deepEqual(classifyApiError(new Anthropic.ServiceUnavailableError(503, undefined, "down", headers)).kind, "server_error");
  assert.deepEqual(classifyApiError(new Anthropic.APIConnectionError({ message: "offline" })).kind, "network");
  assert.deepEqual(classifyApiError(new Anthropic.APIConnectionTimeoutError()).kind, "network");
  for (const e of [
    new Anthropic.RateLimitError(429, undefined, "x", headers),
    new Anthropic.APIConnectionTimeoutError(),
  ]) {
    assert.equal(classifyApiError(e).transient, true);
  }
});

test("classifyApiError: request bugs and auth problems are fatal, not retried", () => {
  for (const e of [
    new Anthropic.BadRequestError(400, undefined, "bad", headers),
    new Anthropic.AuthenticationError(401, undefined, "who", headers),
    new Anthropic.PermissionDeniedError(403, undefined, "no", headers),
    new TypeError("bug"),
    "string thrown",
  ]) {
    const failure = classifyApiError(e);
    assert.equal(failure.kind, "fatal");
    assert.equal(failure.transient, false);
  }
});

test("apologyFor never leaks technical details and offers the hotline", () => {
  const reply = apologyFor(classifyApiError(new Anthropic.OverloadedError(529, undefined, "busy", headers)), "028 3812 3456");
  assert.match(reply, /028 3812 3456/);
  assert.doesNotMatch(reply, /529|overload|error/i);
});

test("config: Haiku 5.5 by default, env overrides are validated", () => {
  const saved = { m: process.env.AGENT_MODEL, e: process.env.AGENT_EFFORT };
  try {
    delete process.env.AGENT_MODEL;
    delete process.env.AGENT_EFFORT;
    assert.equal(agentModel(), DEFAULT_MODEL);
    assert.equal(DEFAULT_MODEL, "claude-haiku-5-5");
    assert.equal(agentEffort("medium"), "medium");
    process.env.AGENT_EFFORT = "low";
    assert.equal(agentEffort("medium"), "low");
    process.env.AGENT_EFFORT = "turbo";
    assert.equal(agentEffort("medium"), "medium");
  } finally {
    if (saved.m === undefined) delete process.env.AGENT_MODEL; else process.env.AGENT_MODEL = saved.m;
    if (saved.e === undefined) delete process.env.AGENT_EFFORT; else process.env.AGENT_EFFORT = saved.e;
  }
});
