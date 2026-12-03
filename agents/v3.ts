/**
 * Milestone v3 - tool use with a hand-written agent loop (no Tool Runner, no Agent SDK).
 * Eight strict tools wrap the backend; every step is logged to logs/v3/<conversation>.jsonl.
 *
 *   npm run eval -- --agent agents/v3.ts
 */
import type { CreateAgent } from "../eval-kit/src/contract";
import { createV3Agent } from "./v3/agent";

export const createAgent: CreateAgent = (ctx) => createV3Agent(ctx);
