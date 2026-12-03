/**
 * How much of the first turn is read from the cache when conversations start at different
 * times, as they do in production.
 *
 *   node --env-file=.env --import tsx scripts/cache-probe.ts agents/v6.ts agents/v7.ts
 *
 * The eval cannot show this: most scenarios share the same clock (2 Dec, 11:30), so every
 * conversation sends the same system prompt and finds it cached. Here each conversation
 * starts a few minutes after the one before. Agents run one after another, each on its own
 * series of start times, so their restaurant prompts never match. The tools and the SDK's own
 * system block are the same for every agent, though: the first agent's first conversation
 * writes them, and later agents find them cached.
 */
import { RestaurantBackend } from "../eval-kit/src/backend/restaurant-backend";
import { loadAgentModule } from "../eval-kit/src/cli/load-agent-module";
import { costOfRecord, loadPricing } from "../eval-kit/src/metrics/usage-cost-calculator";
import { createBackendState, KIT_ROOT, loadRestaurantData } from "../eval-kit/src/runner/scenario-loader";

const CONVERSATIONS = 6;
const MESSAGE = "Chào quán";
const agentPaths = process.argv.slice(2);
if (!agentPaths.length) throw new Error("usage: scripts/cache-probe.ts <agent.ts>...");

const [data, pricing] = await Promise.all([loadRestaurantData(), loadPricing(KIT_ROOT)]);
/** Opening time plus `minutes`, on the eval's day (all within ordering hours). */
const startAt = (minutes: number) => {
  const at = new Date(Date.parse("2026-12-02T08:00:00+07:00") + minutes * 60_000);
  return `${new Date(at.getTime() + 7 * 3_600_000).toISOString().slice(0, 19)}+07:00`;
};

console.log("| Agent | Conversation | Starts at | Cache write | Cache read | Uncached input | Cost $ |");
console.log("|---|---|---|---|---|---|---|");
for (const [a, agentPath] of agentPaths.entries()) {
  const { createAgent } = await loadAgentModule(agentPath);
  let write = 0;
  let cost = 0;
  for (let i = 0; i < CONVERSATIONS; i++) {
    const now = startAt(a * 120 + i * 7);
    const scenario = { id: "cache-probe", title: "", category: "info" as const, now, user: { persona: "", goal: "", facts: {}, opening: "" }, expect: { orders: [] }, rubric: [] };
    const agent = await createAgent({ backend: new RestaurantBackend(createBackendState(data, scenario)), now, conversationId: `cache-probe-${a}-${i}` });
    const { usage } = await agent.respond(MESSAGE);
    await agent.close?.();
    const sum = (key: "cacheCreationInputTokens" | "cacheReadInputTokens" | "inputTokens") => usage.reduce((n, u) => n + (u[key] ?? 0), 0);
    const turnCost = usage.reduce((n, u) => n + (costOfRecord(pricing, u) ?? 0), 0);
    write += sum("cacheCreationInputTokens");
    cost += turnCost;
    console.log(`| ${agentPath} | ${i + 1} | ${now.slice(11, 16)} | ${sum("cacheCreationInputTokens")} | ${sum("cacheReadInputTokens")} | ${sum("inputTokens")} | ${turnCost.toFixed(5)} |`);
  }
  console.log(`| ${agentPath} | **all** | | **${write}** | | | **${cost.toFixed(5)}** |`);
}
