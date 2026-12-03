/**
 * Milestone v7 - cost. v6, with the system prompt ordered so that everything shared by every
 * conversation is cached once, and run at low effort.
 *
 *   npm run eval -- --agent agents/v7.ts
 */
import type { CreateAgent } from "../eval-kit/src/contract";
import { createV7Agent } from "./v7/agent";

export const createAgent: CreateAgent = (ctx) => createV7Agent(ctx);
