/**
 * Milestone v8 - the service. The agent is v7's; v8 is everything around it: the HTTP API and
 * web page (src/server, web/), per-turn logs, limits per conversation, Docker, and five more
 * scenarios (scenarios/).
 *
 *   npm start                                # the web page on http://127.0.0.1:3000
 *   npm run eval -- --agent agents/v8.ts
 */
import type { CreateAgent } from "../eval-kit/src/contract";
import { createV7Agent } from "./v7/agent";

export const createAgent: CreateAgent = (ctx) => createV7Agent(ctx);
