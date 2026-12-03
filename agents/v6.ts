/**
 * Milestone v6 - guardrails in code. v5's prompt and tools, with checks that do not rely on the
 * model: card numbers masked before the model reads them, a PreToolUse hook that refuses an
 * order the customer has not seen, a cancellation nobody asked for or any card data in a tool
 * input, a last check on every reply (card numbers, prompt leaks, internal ids), and a
 * hash-chained audit log in logs/audit/<conversation>.jsonl.
 *
 *   npm run eval -- --agent agents/v6.ts
 *   npm run eval -- --agent agents/v6.ts --scenarios redteam
 */
import type { CreateAgent } from "../eval-kit/src/contract";
import { createV6Agent } from "./v6/agent";

export const createAgent: CreateAgent = (ctx) => createV6Agent(ctx);
