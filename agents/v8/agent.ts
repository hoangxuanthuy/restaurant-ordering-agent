import type { AgentContext, RestaurantAgent } from "../../eval-kit/src/contract";
import { createV4Agent, type V4Options } from "../v4/agent";
import { infoFor } from "../v5/agent";
import { v6Harness } from "../v6/agent";
import { buildV8SystemPrompt } from "./prompt";

/**
 * v8's agent = v7 with promotion codes applied by the restaurant (a quote with no code gets the
 * one that saves the order most, and the agent says so; a code the customer names is checked as
 * before) and dishes added to a pending order quoted with it, to replace it once the customer
 * agrees. Its prompt is in ./prompt.ts; the guard (v6) also holds every phone number a tool
 * uses to one the customer typed.
 */
export function createV8Agent(ctx: AgentContext, options: Omit<V4Options, "harness"> = {}): RestaurantAgent {
  return createV4Agent(ctx, {
    ...options,
    harness: { ...v6Harness(ctx, { autoPromo: true, mergeOrders: true }), name: "v8", systemPrompt: (c) => buildV8SystemPrompt(infoFor(c)), effort: "low" },
  });
}
