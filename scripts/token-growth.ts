/**
 * Measures how prompt size grows across a 10-turn conversation for any agent.
 *
 *   node --env-file=.env --import tsx scripts/token-growth.ts agents/v1.ts
 *
 * The Messages API is stateless: every turn resends the system prompt plus the whole
 * history, so input tokens rise roughly linearly with the turn number and the cost of
 * the conversation grows roughly quadratically.
 */
import { RestaurantBackend } from "../eval-kit/src/backend/restaurant-backend";
import { loadAgentModule } from "../eval-kit/src/cli/load-agent-module";
import { costOfRecord, loadPricing } from "../eval-kit/src/metrics/usage-cost-calculator";
import { createBackendState, KIT_ROOT, loadRestaurantData } from "../eval-kit/src/runner/scenario-loader";

const TURNS = [
  "Chào quán, hôm nay quán mở tới mấy giờ?",
  "Quán có giao tới Quận 3 không, phí bao nhiêu?",
  "Phở bò có mấy size, giá sao?",
  "Bún bò Huế có cay không, thêm gì được?",
  "Món nào không có đậu phộng?",
  "Có mã giảm giá gì không?",
  "Đơn tối thiểu để giao là bao nhiêu?",
  "Có nước uống gì không có sữa?",
  "Tráng miệng có gì?",
  "Thanh toán bằng gì được vậy?",
];

const agentPath = process.argv[2] ?? "agents/v1.ts";
const now = "2026-12-02T11:30:00+07:00";
const { createAgent } = await loadAgentModule(agentPath);
const [data, pricing] = await Promise.all([loadRestaurantData(), loadPricing(KIT_ROOT)]);
const scenario = { id: "token-growth", title: "", category: "info" as const, now, user: { persona: "", goal: "", facts: {}, opening: "" }, expect: { orders: [] }, rubric: [] };
const agent = await createAgent({ backend: new RestaurantBackend(createBackendState(data, scenario)), now, conversationId: "token-growth" });

console.log(`Agent: ${agentPath}\n`);
console.log("| Turn | Prompt tokens (in + cache) | Output tokens | Cost $ |");
console.log("|---|---|---|---|");
let total = 0;
for (const [i, message] of TURNS.entries()) {
  const { usage } = await agent.respond(message);
  const prompt = usage.reduce((n, u) => n + u.inputTokens + (u.cacheCreationInputTokens ?? 0) + (u.cacheReadInputTokens ?? 0), 0);
  const out = usage.reduce((n, u) => n + u.outputTokens, 0);
  const cost = usage.reduce((n, u) => n + (costOfRecord(pricing, u) ?? 0), 0);
  total += cost;
  console.log(`| ${i + 1} | ${prompt.toLocaleString("en-US")} | ${out} | ${cost.toFixed(5)} |`);
}
console.log(`\nTotal: $${total.toFixed(5)}`);
await agent.close?.();
