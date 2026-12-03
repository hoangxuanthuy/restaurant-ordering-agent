/**
 * Milestone v5 - better tools, leaner context. The v4 harness (Agent SDK, sessions, lockdown)
 * with new tools: short text outputs instead of backend JSON, errors that say how to fix the
 * call, restaurant facts in the prompt instead of a tool, and a search that lists every dish
 * a vague name could mean. Every step is logged to logs/v5/<conversation>.jsonl.
 *
 *   npm run eval -- --agent agents/v5.ts
 */
import type { CreateAgent } from "../eval-kit/src/contract";
import { createV5Agent } from "./v5/agent";

export const createAgent: CreateAgent = (ctx) => createV5Agent(ctx);
