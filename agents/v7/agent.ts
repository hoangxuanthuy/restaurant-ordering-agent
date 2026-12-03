import type { AgentContext, RestaurantAgent } from "../../eval-kit/src/contract";
import { createV4Agent, type V4Options } from "../v4/agent";
import { infoFor } from "../v5/agent";
import { v6Harness } from "../v6/agent";
import { buildV7SystemPrompt } from "./prompt";

/** v7 = v6 with a system prompt split for caching across conversations. */
export function createV7Agent(ctx: AgentContext, options: Omit<V4Options, "harness"> = {}): RestaurantAgent {
  return createV4Agent(ctx, {
    ...options,
    harness: { ...v6Harness(ctx), name: "v7", systemPrompt: (c) => buildV7SystemPrompt(infoFor(c)) },
  });
}
