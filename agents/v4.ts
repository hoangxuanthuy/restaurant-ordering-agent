/**
 * Milestone v4 - the v3 agent moved to the Claude Agent SDK: the same tools as Zod schemas on
 * an in-process MCP server, the SDK runs the loop, later turns resume the session.
 * Every step is logged to logs/v4/<conversation>.jsonl.
 *
 *   npm run eval -- --agent agents/v4.ts
 */
import type { CreateAgent } from "../eval-kit/src/contract";
import { createV4Agent } from "./v4/agent";

export const createAgent: CreateAgent = (ctx) => createV4Agent(ctx);
