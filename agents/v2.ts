/**
 * Milestone v2 - real system prompt + structured output.
 * The model answers with JSON {action, reply, draft, customer, ...}; our code calls the
 * backend for quote / place_order / lookup_order / cancel_order, then asks the model to
 * write the reply from the result.
 *
 *   npm run eval -- --agent agents/v2.ts
 *   V2_PROMPT=a npm run eval -- --agent agents/v2.ts     # compare prompt variants a | b | c
 *   V2_PLACEMENT=system-message npm run eval -- ...       # where the backend result goes
 */
import type { CreateAgent } from "../eval-kit/src/contract";
import { createV2Agent } from "./v2/agent";
import type { ResultPlacement } from "./v2/agent";
import type { PromptVariant } from "./v2/prompts";

const variant = (["a", "b", "c"] as const).find((v) => v === process.env.V2_PROMPT) as PromptVariant | undefined;

const placements: ResultPlacement[] = ["user-message", "customer-turn", "system-message"];
const placement = placements.find((p) => p === process.env.V2_PLACEMENT);

export const createAgent: CreateAgent = (ctx) => createV2Agent(ctx, { variant, placement });
