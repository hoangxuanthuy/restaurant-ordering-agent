/**
 * Milestone v8 - the service: the HTTP API and web page (src/server, web/), per-turn logs,
 * limits per conversation, Docker, and six more scenarios (scenarios/). The agent is v7's with
 * what serving real customers asked for (agents/v8): the restaurant applies its promotion codes
 * itself, dishes added to a pending order are merged into a new one, and the prompt's rules for
 * read-backs, cancelling, delivery times and the customer's phone number.
 *
 *   npm start                                # the web page on http://127.0.0.1:3000
 *   npm run eval -- --agent agents/v8.ts
 */
import type { CreateAgent } from "../eval-kit/src/contract";
import { createV8Agent } from "./v8/agent";

export const createAgent: CreateAgent = (ctx) => createV8Agent(ctx);
