/**
 * The chatbot as a web service: the page at /, the API at /api/chat.
 *
 *   npm start                          # http://127.0.0.1:3000
 *   RESTAURANT_TIME=11:30 npm start    # always lunchtime, so the demo takes orders at night too
 *
 * Settings (environment): PORT, HOST, AGENT (agent file), RESTAURANT_TIME ("live", "HH:MM" or
 * ISO), MAX_TURNS, MAX_COST_USD, MAX_DAILY_COST_USD, MAX_NEW_PER_HOUR, IDLE_MINUTES,
 * MAX_SESSIONS, TURN_LOG (file for the per-turn log, "" for stdout only), AGENT_LOG_DIR (folder
 * for the step and audit logs).
 */
import { join } from "node:path";
import { RestaurantBackend } from "../../eval-kit/src/backend/restaurant-backend";
import { isTimeInRange, localTimeHHMM } from "../../eval-kit/src/backend/text-and-time-utils";
import { loadAgentModule } from "../../eval-kit/src/cli/load-agent-module";
import { loadPricing } from "../../eval-kit/src/metrics/usage-cost-calculator";
import { createBackendState, KIT_ROOT, loadRestaurantData } from "../../eval-kit/src/runner/scenario-loader";
import { ChatService, DEFAULT_LIMITS } from "./chat-service";
import { restaurantClock } from "./clock";
import { createHttpServer, defaultFontRoot } from "./http";
import { createTurnLog } from "./turn-log";

const env = process.env;
const REPO = join(import.meta.dirname, "../..");
const number = (name: string, fallback: number) => {
  const value = env[name] === undefined || env[name] === "" ? fallback : Number(env[name]);
  if (!Number.isFinite(value) || value <= 0) throw new Error(`${name} must be a positive number`);
  return value;
};

const clock = restaurantClock(env.RESTAURANT_TIME || "live");
const [data, pricing, { createAgent, agentPath }] = await Promise.all([
  loadRestaurantData(),
  loadPricing(KIT_ROOT),
  loadAgentModule(env.AGENT ?? join(REPO, "agents/v8.ts")),
]);
const state = createBackendState(data, {
  id: "web",
  title: "web",
  category: "info",
  now: clock(),
  user: { persona: "", goal: "", facts: {}, opening: "" },
  expect: { orders: [] },
  rubric: [],
});

const chat = new ChatService({
  createAgent,
  backend: new RestaurantBackend(state),
  state,
  clock,
  pricing,
  turnLog: createTurnLog(env.TURN_LOG === "" ? undefined : (env.TURN_LOG ?? join(REPO, "logs/turns.jsonl"))),
  limits: {
    maxTurns: number("MAX_TURNS", DEFAULT_LIMITS.maxTurns),
    maxCostUsd: number("MAX_COST_USD", DEFAULT_LIMITS.maxCostUsd),
    maxDailyCostUsd: number("MAX_DAILY_COST_USD", DEFAULT_LIMITS.maxDailyCostUsd),
    maxNewPerClientPerHour: number("MAX_NEW_PER_HOUR", DEFAULT_LIMITS.maxNewPerClientPerHour),
    idleMinutes: number("IDLE_MINUTES", DEFAULT_LIMITS.idleMinutes),
    maxSessions: number("MAX_SESSIONS", DEFAULT_LIMITS.maxSessions),
  },
});

const server = createHttpServer({
  chat,
  webRoot: join(REPO, "web"),
  fontRoot: defaultFontRoot(),
  status: () => {
    const now = clock();
    const localTime = localTimeHHMM(now, data.timezone);
    const { name, address, hotline, hours } = data;
    return { name, address, hotline, hours, localTime, acceptingOrders: isTimeInRange(localTime, hours.open, hours.lastOrder) };
  },
});

const sweeper = setInterval(() => {
  chat.sweep().catch((error: unknown) => console.error("sweep:", error));
  // The backend records every call for the eval's grader; a long-running service has no grader.
  state.callLog.length = 0;
}, 60_000);
sweeper.unref();

const port = number("PORT", 3000);
const host = env.HOST ?? "127.0.0.1";
server.listen(port, host, () => {
  console.log(`Bếp Nhà Mình on http://${host}:${port} · agent ${agentPath} · clock ${env.RESTAURANT_TIME || "live"}`);
});

let stopping = false;
async function stop(signal: string) {
  if (stopping) return;
  stopping = true;
  console.log(`${signal}: closing ${chat.openSessions} conversation(s)`);
  // Docker waits 10 s before SIGKILL; give up a little earlier than that.
  setTimeout(() => process.exit(1), 8_000).unref();
  const closed = new Promise((resolve) => server.close(resolve)); // no new requests; open ones finish
  await chat.closeAll(6_000); // replies in progress get 6 s, then are aborted
  await closed;
  process.exit(0);
}
process.on("SIGINT", () => void stop("SIGINT"));
process.on("SIGTERM", () => void stop("SIGTERM"));
