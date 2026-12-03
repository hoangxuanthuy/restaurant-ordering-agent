/**
 * Where should the backend result go so the model actually uses it?
 *
 * v2's first design sent the quote back as its own user message. In the eval the agent then
 * told customers it was "still checking the price" although the quote had succeeded. This
 * script replays one quote turn with three placements and counts how often the reply contains
 * the quoted total (170.000đ = 2 large beef pho + 1 kumquat tea + 15.000đ delivery to Quận 3).
 *
 *   node --env-file=.env --import tsx scripts/experiments/v2-result-placement.ts [samples=8]
 */
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { executeDecision, stripParsedOutput } from "../../agents/v2/agent";
import { backendResultMessage, buildV2SystemPrompt } from "../../agents/v2/prompts";
import { AgentDecision, FinalReply } from "../../agents/v2/schema";
import { agentModel } from "../../src/shared/config";
import { makeContext } from "../../test/support/fixtures";

const samples = Number(process.argv[2] ?? 8);
const client = new Anthropic();
const model = agentModel();
const ctx = makeContext();
const system = buildV2SystemPrompt("c", ctx.backend.getRestaurantInfo(), ctx.backend.getMenu());
const customer = "Cho mình 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé";

const first = await client.messages.parse({
  model,
  max_tokens: 8000,
  system,
  messages: [{ role: "user", content: customer }],
  output_config: { effort: "medium", format: zodOutputFormat(AgentDecision) },
});
const decision = first.parsed_output;
if (decision?.action !== "quote") throw new Error(`expected a quote decision, got ${decision?.action}`);
const result = backendResultMessage("quote", executeDecision(ctx, decision));

const placements: Array<[string, Anthropic.MessageParam[]]> = [
  ["separate user message after the decision", [
    { role: "user", content: customer },
    { role: "assistant", content: stripParsedOutput(first.content) },
    { role: "user", content: result },
  ]],
  ["mid-conversation system message", [
    { role: "user", content: customer },
    { role: "system", content: result },
  ]],
  ["second text block of the customer's turn", [
    { role: "user", content: [{ type: "text", text: customer }, { type: "text", text: result }] },
  ]],
];

console.log(`| Placement | Replies quoting 170.000đ (of ${samples}) |\n|---|---|`);
for (const [name, messages] of placements) {
  const replies = await Promise.all(
    Array.from({ length: samples }, () =>
      client.messages.parse({ model, max_tokens: 8000, system, messages, output_config: { effort: "medium", format: zodOutputFormat(FinalReply) } }),
    ),
  );
  const hits = replies.filter((r) => /170[.,]000/.test(r.parsed_output?.reply ?? "")).length;
  console.log(`| ${name} | ${hits} |`);
}
