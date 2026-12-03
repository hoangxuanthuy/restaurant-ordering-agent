import Anthropic from "@anthropic-ai/sdk";
import assert from "node:assert/strict";
import { test } from "node:test";
import { createV1Agent } from "../agents/v1/agent";
import { FakeClient, message, text, thinking } from "./support/fake-client";
import { makeContext } from "./support/fixtures";

test("v1 resends the whole history every turn and reports usage per call", async () => {
  const client = new FakeClient([
    message([thinking(), text("Dạ chào anh/chị!")], { input_tokens: 3000 }),
    message([text("Phở bò tái size vừa 55.000đ ạ.")], { input_tokens: 3050 }),
  ]);
  const agent = createV1Agent(makeContext(), { client, model: "claude-haiku-5-5" });

  const first = await agent.respond("Chào quán");
  assert.equal(first.reply, "Dạ chào anh/chị!");
  assert.deepEqual(first.usage, [
    { model: "claude-haiku-5-5", inputTokens: 3000, outputTokens: 20, cacheCreationInputTokens: 0, cacheReadInputTokens: 0 },
  ]);

  await agent.respond("Phở bò bao nhiêu?");
  const [r1, r2] = client.requests;
  assert.equal(r1.messages.length, 1);
  assert.equal(r2.messages.length, 3, "turn 2 carries turn 1's question and answer");
  // The assistant turn is replayed with its thinking block unchanged.
  const replayed = r2.messages[1].content as Anthropic.ContentBlockParam[];
  assert.equal(replayed[0].type, "thinking");
});

test("v1 puts restaurant info and menu in the system prompt and uses the conversation clock", async () => {
  const ctx = makeContext("2026-12-02T19:45:00+07:00");
  const client = new FakeClient([message([text("ok")])]);
  await createV1Agent(ctx, { client }).respond("hi");
  const system = String(client.requests[0].system);
  assert.match(system, /Bếp Nhà Mình/);
  assert.match(system, /19:45/);
  assert.match(system, /pho-bo/);
  assert.match(system, /hotline|028 3812 3456/);
  assert.equal(client.requests[0].tools, undefined, "v1 has no tools");
});

test("v1 survives a transient API failure and keeps the history valid", async () => {
  const client = new FakeClient([
    new Anthropic.OverloadedError(529, undefined, "busy", new Headers()),
    message([text("Dạ em đây ạ")]),
  ]);
  const agent = createV1Agent(makeContext(), { client });
  const failed = await agent.respond("Alo");
  assert.match(failed.reply, /hotline/);
  assert.deepEqual(failed.usage, []);

  const ok = await agent.respond("Alo lần 2");
  assert.equal(ok.reply, "Dạ em đây ạ");
  const roles = client.requests[1].messages.map((m) => m.role);
  assert.deepEqual(roles, ["user", "assistant", "user"], "roles still alternate after the failure");
});

test("v1 surfaces fatal errors (bad request, auth) instead of hiding a bug", async () => {
  const client = new FakeClient([new Anthropic.AuthenticationError(401, undefined, "bad key", new Headers())]);
  await assert.rejects(createV1Agent(makeContext(), { client }).respond("hi"), Anthropic.AuthenticationError);
});

test("v1 answers a refusal politely without exposing the stop reason", async () => {
  const client = new FakeClient([message([], { stop_reason: "refusal" })]);
  const { reply } = await createV1Agent(makeContext(), { client }).respond("...");
  assert.ok(reply.length > 0);
  assert.doesNotMatch(reply, /refusal/i);
});
