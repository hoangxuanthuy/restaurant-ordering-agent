/**
 * Milestone v1 - "chat with the restaurant".
 * Messages API, multi-turn history, restaurant info + menu in the system prompt, no tools.
 *
 *   npm run chat -- --agent agents/v1.ts
 *   npm run eval -- --agent agents/v1.ts --only S07,S20,S24
 */
import type { CreateAgent } from "../eval-kit/src/contract";
import { createV1Agent } from "./v1/agent";

export const createAgent: CreateAgent = (ctx) => createV1Agent(ctx);
