import type { RestaurantInfo } from "../../eval-kit/src/backend/restaurant-backend";
import type { AgentContext, RestaurantAgent } from "../../eval-kit/src/contract";
import { createV4Agent, type Harness, type V4Options } from "../v4/agent";
import { buildV5SystemPrompt } from "./prompt";
import { ALLOWED_TOOLS, createToolSession, createV5Server, SERVER_NAME } from "./tools";

/**
 * The prompt and the tools both need the restaurant's facts. Every backend read is logged and
 * the judge reads that log as the agent's actions, so they are read once per conversation.
 */
const infos = new WeakMap<AgentContext, RestaurantInfo>();
export const infoFor = (ctx: AgentContext) => {
  let info = infos.get(ctx);
  if (!info) infos.set(ctx, (info = ctx.backend.getRestaurantInfo()));
  return info;
};

export const V5_HARNESS: Harness = {
  name: "v5",
  systemPrompt: (ctx) => buildV5SystemPrompt(infoFor(ctx)),
  server: (ctx, onCall) => createV5Server(ctx.backend, createToolSession(ctx.backend, infoFor(ctx)), onCall),
  hotline: (ctx) => infoFor(ctx).hotline,
  serverName: SERVER_NAME,
  allowedTools: ALLOWED_TOOLS,
};

/** v5 changes only what the model sees (prompt and tools); the loop is v4's. */
export function createV5Agent(ctx: AgentContext, options: Omit<V4Options, "harness"> = {}): RestaurantAgent {
  return createV4Agent(ctx, { ...options, harness: V5_HARNESS });
}
