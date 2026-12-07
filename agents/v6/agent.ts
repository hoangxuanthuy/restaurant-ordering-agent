import type { AgentContext, RestaurantAgent } from "../../eval-kit/src/contract";
import { createV4Agent, type Harness, type V4Options } from "../v4/agent";
import { infoFor, V5_HARNESS } from "../v5/agent";
import { createToolSession, createV5Server, type ToolSession } from "../v5/tools";
import { createGuard } from "./guard";
import { maskCardNumbers } from "./policy";

/**
 * v6 = v5's prompt and tools, plus a guard per conversation: card numbers masked before the
 * model reads them (in customer messages and in tool output, such as a review or an order
 * note), every tool call checked in a PreToolUse hook, the reply checked before the
 * customer reads it, and all of it in a hash-chained audit log (logs/audit/).
 */
export function v6Harness(ctx: AgentContext, toolOptions: Pick<ToolSession, "autoPromo" | "mergeOrders"> = {}): Harness {
  // One tool session, shared with the guard, so the guard sees the quotes and the menu the
  // tools read without reading the backend itself: the judge counts every backend call as an
  // agent action.
  const session = createToolSession(ctx.backend, infoFor(ctx), toolOptions);
  return {
    ...V5_HARNESS,
    name: "v6",
    server: (_ctx, onCall) => createV5Server(ctx.backend, session, onCall, maskCardNumbers),
    guard: () => createGuard(ctx.conversationId, session),
  };
}

export function createV6Agent(ctx: AgentContext, options: Omit<V4Options, "harness"> = {}): RestaurantAgent {
  return createV4Agent(ctx, { ...options, harness: v6Harness(ctx) });
}
