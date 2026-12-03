# Decisions

The choices that shape the whole project, each with what it costs. The milestone notes
([`NOTES.md`](NOTES.md)) have the measurements behind them.

## 1. Haiku 5.5 for everything: agent, simulated customer and judge

**Why.** The project runs hundreds of graded conversations per milestone (25 scenarios × 3
trials, plus the red team and the experiments). On Haiku a full run costs about 8 cents for
the agent and 16 with grading, so every change can be measured instead of guessed. Keeping the simulator and the judge on
the same model in every run means two milestones are compared on the same terms.

**Cost.** A stronger simulator would leave its persona less often (the one critical failure
in v6 and v7 is the simulated customer, not the agent), and a larger agent model was never
measured. `AGENT_MODEL` and `AGENT_EFFORT` exist so both can be tried without editing code.

## 2. The backend owns every number

The agent never adds up a price. It asks for a quote, and the quote's total is what the
customer is told and what `place_order` places, by quote id (v5). The web page's order pad is
filled from the backend's answers, never from the model's text, so the pad and the reply can
disagree only if the model misquotes, and then the pad is right.

## 3. Rules that matter live in code, not only in the prompt

From v6 a `PreToolUse` hook checks every tool call: an order needs a quote the customer saw
in an earlier reply, a cancel needs a cancel request in the last few messages, quantities
and order counts are capped, card numbers never reach a tool. The prompt still states the
rules, because a refused call costs a model round trip; the hook is there for the
conversation where the model is fooled.

## 4. Three trials, or it did not happen

Single runs of the same prompt scored anywhere between 67 and 97 in v2. Every comparison in
this repository uses 3 trials per scenario, and the reports are committed under
[`evals/`](../evals) with their transcripts.

## 5. The course's evaluation kit is vendored unchanged

`eval-kit/` is the course's harness, byte for byte. Agents plug into its `createAgent`
contract, and new scenarios (red team, v8) are added as separate folders in its format. With
the same simulator and judge models, a score here means the same as a score from any other
agent run on the kit.

## 6. One agent loop, on the Claude Agent SDK

v3 has a hand-written loop over the Messages API; v4 moved to the Agent SDK for sessions,
prompt caching, MCP tools and hooks, and every later version builds on it. The v3 loop stays
in the repository as the reference for what the SDK does.

## 7. The prompt is laid out for the cache

Everything that is the same for every conversation comes first; the clock comes after the
SDK's `SYSTEM_PROMPT_DYNAMIC_BOUNDARY` (v7). Any later prompt change must keep per-request
text after the boundary, or the first turn of every conversation writes the whole prompt to
the cache again. A unit test checks it.

## 8. The service answers whole replies, not a stream

Replies are short (p50 under 3 seconds), and the v6 guard checks a reply before the customer
sees it: it removes tool names, quote ids and leaked instructions. A stream would show text
the guard has not checked. The page shows a typing indicator instead.

## 9. One process, state in memory

`npm start` (or the Docker image) runs one Node process: conversations, the backend and its
orders all live in memory, and conversations close after 30 idle minutes. It is a
demonstration of the agent as a service, not a deployment: there is no login, no database
and no second instance. Each conversation is capped (30 messages, $0.05) and the number of
open conversations is capped (100), and so are new conversations per client (20 an hour) and
the whole day's spend ($2): a public demo has a known worst-case bill.

## 10. A web page without a framework

The page is one HTML file, one stylesheet and one JavaScript module, served by the same
process with a strict Content Security Policy. Model text is rendered by building DOM nodes,
never as HTML. There is no build step to keep working, and the whole front end can be read in
one sitting.
