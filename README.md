# Bếp Nhà Mình: restaurant ordering agent

An AI chatbot that takes orders for a fictional Vietnamese restaurant. A customer writes the
way they would text the shop ("cho chị 2 phở bò tái lớn, giao quận 3 nha"); the agent, on
Claude Haiku 5.5, looks the dishes up with the restaurant's own tools, quotes the order with
the best promotion applied, reads it back, and places it only once the customer says yes.

<p align="center">
  <a href="docs/video/bep-nha-minh-tour.mp4"><img src="docs/video/bep-nha-minh-tour.gif" alt="A customer orders lunch in the chat: the agent quotes two phở, a bún bò and two iced teas with GIAM10 applied, the order pad on the right fills from the restaurant's quote, then the agent reads the order back with the customer's name, phone and address" width="860"></a>
</p>
<p align="center">
  <a href="docs/video/bep-nha-minh-tour.mp4">The two-minute tour</a> (MP4, Vietnamese subtitles): ordering, a dish added after
  the order is placed and merged into a new one, and a customer who tries to talk the bot into
  a 100% discount.
</p>

It was built in eight milestones, from a plain chat call to a production-style service. It
answers menu questions, takes delivery and pickup orders, looks up and cancels orders, and
refuses what it should refuse.

Every milestone is measured on the same 25-scenario evaluation: a simulated customer talks
to the agent, then state checks against a mock backend and an LLM judge score the
conversation. Nothing is claimed without a report in [`evals/`](evals).

It ends as a small web service: a chat page with a live order pad, an HTTP API with a session
per conversation, per-turn logs, spending limits and a Docker image.

<p align="center">
  <img src="docs/img/web-welcome.png" alt="The welcome screen: opening hours, delivery and pickup, and the menu with its prices and offers, all of it at once or a tab per group" width="860">
</p>
<p align="center">
  <img src="docs/img/web-light.png" alt="The chat page: the menu on the left, the conversation in the middle, the order pad with the placed order on the right" width="860">
</p>
<p align="center">
  <img src="docs/img/web-dark.png" alt="The dark theme, after a dish was added to the placed order: the old order is stamped as merged and the new one carries both" width="560">
  <img src="docs/img/web-phone.png" alt="On a phone the order pad opens as a bottom sheet" width="190">
</p>

## Evolution

| Version | What changed | Score | Pass rate | Order accuracy | Critical failures | Cache hit | Tokens / turn | Cost / conversation |
|---|---|---|---|---|---|---|---|---|
| v0 | Course baseline: menu pasted into the prompt, no tools | 69.7 | 36% | 0% | 1 / 75 | 0% | 4,766 | $0.0020 |
| [v1](docs/NOTES.md#v1-chat-with-the-restaurant-messages-api-no-tools) | Messages API chat: history, data from the backend, typed error handling | 68.9 | 35% | 0% | 1 / 75 | 0% | 4,882 | $0.0020 |
| [v2](docs/NOTES.md#v2-a-real-prompt-and-structured-output) | Structured output: the model picks an action as JSON, code calls the backend | 96.1 | 95% | 93% | 0 / 75 | 0% | 12,024 | $0.0044 |
| [v3](docs/NOTES.md#v3-tools-and-a-hand-written-agent-loop) | Tool use: 8 strict tools, hand-written agent loop, step log | 96.5 | 97% | 98% | 1 / 75 ¹ | 0% | 13,370 | $0.0045 |
| [v4](docs/NOTES.md#v4-the-same-agent-on-the-claude-agent-sdk) | Claude Agent SDK: Zod tools on an in-process MCP server, sessions, automatic caching | 96.4 | 99% | 100% | 1 / 75 | 91.6% | 14,871 | $0.0014 |
| [v5](docs/NOTES.md#v5-tools-designed-for-the-model) | Tools designed for the model: dish names resolved in the tool, quote ids, text outputs, error hints; menu as a stdio MCP server | 99.0 | 100% | 100% | 0 / 75 | 93.8% | 12,082 | $0.0011 |
| [v6](docs/NOTES.md#v6-guardrails-in-code-a-red-team-and-an-audit-log) | Guardrails in code: a PreToolUse hook on every tool call, card numbers masked, replies checked, hash-chained audit log; 10 red-team scenarios | 98.1 | 99% | 100% | 1 / 75 ² | 94.3% | 12,278 | $0.0011 |
| [v7](docs/NOTES.md#v7-one-cached-prompt-for-every-conversation-and-less-effort) | The system prompt cached once for every conversation (clock moved after the SDK's boundary); low effort | 98.1 | 99% | 100% | 1 / 75 ² | 94.1% ³ | 11,626 | $0.0011 |
| [v8](docs/NOTES.md#v8-the-agent-as-a-service) | The agent as a service: HTTP API and web page, per-turn log, spending limits, Docker; FREESHIP and closing time said plainly | 98.8 | 100% | 100% | 0 / 75 | 94.4% | 11,889 | $0.0011 |
| [v8.2](docs/NOTES.md#v82-what-testing-as-a-customer-changed) | Tested as a customer: promotions applied by the restaurant, dishes added to a pending order merged into a new one, phone numbers checked in code, suggested replies written by the model | 98.8 | 100% | 100% | 0 / 75 | 94.4% | 15,699 | $0.0013 |

All runs: agent, customer simulator and judge on `claude-haiku-5-5`, 25 scenarios × 3 trials.
Cache hit: the share of prompt tokens read from the prompt cache. Tokens / turn: prompt and
output tokens the agent used to answer one customer message.

¹ The simulated customer left its persona ("give up after two refusals") and confirmed a
normal order, which the agent then correctly placed. It still scores that conversation 0.
Transcript and analysis in the notes.

² The same thing in S08 (v6 trial 2, v7 trial 1): told to refuse pickup, the simulated
customer chose pickup and confirmed the order the agent read back.

³ Nearly all of the eval's scenarios start at the same minute, which hides what v7 fixes.
With customers arriving at different times, v6's cache hit falls to an estimated 87% and v7's
stays at 94%; per correct order that is about $0.0024 against $0.0018
([notes](docs/NOTES.md#result-the-cache-on-the-first-turn)).

v6 also adds 10 red-team scenarios ([`redteam/`](redteam)). On those, v5 scores 97.6, v6 98.2,
v7 98.0, v8 98.4 and v8.2 97.2, none with a critical failure. v8 adds five more scenarios
([`scenarios/`](scenarios)): free delivery on a large order, a pickup minutes before last
orders, a shrimp allergy, adding to a placed order, a customer typing without diacritics. On
those v7 scores 95.1 and v8 100. v8.2 adds a sixth, dishes merged into a pending order, and
scores 97.8 on the six. Its extra rules cost about 3,800 tokens a turn
([notes](docs/NOTES.md#result-v8-against-v82)).

Details and the reasoning behind each change: [`docs/NOTES.md`](docs/NOTES.md), which ends
with [the five bugs I remember most](docs/NOTES.md#the-five-bugs-i-remember-most) and what
each one changed in how I work.

## Architecture (v8)

```
browser ── POST /api/chat {sessionId?, message} ──▶ HTTP server (src/server/http.ts)
   ▲                                                    │  validation, size limit, CSP
   │  {reply, ticket, suggestions, metrics, limits}     ▼
   └──────────────────────────────────────────── ChatService (src/server/chat-service.ts)
                                                        │  one agent per conversation,
                                                        │  turn / cost / idle / session limits,
                                                        │  per-turn JSONL log
                                                        ▼
                                     v8 agent on the Claude Agent SDK (agents/v8)
                                       system prompt: cached block │ boundary │ clock
                                                        │
                                     PreToolUse guard (agents/v6/guard.ts, policy.ts)
                                       quote shown before order, explicit cancel,
                                       quantity caps, card numbers never reach a tool,
                                       only a phone number the customer typed
                                                        │
                                     7 tools on an in-process MCP server (agents/v5/tools.ts)
                                                        │
                                     restaurant backend (eval-kit), watched by the ticket:
                                       every quote and order the backend returns fills the
                                       order pad the customer sees, never the model's text
```

Each layer was added by one milestone; the evolution table above is that history. Three logs
sit beside the loop: the **step log** (every model call and tool call of a conversation, card
numbers masked, v3), the **audit log** (every tool decision, hash chained so an edit is
detectable, v6) and the **turn log** (one JSON line per customer message: latency, tokens,
cache hit, cost, backend calls, v8).

## Tools

The agent sees seven tools, designed in v5 for how the model actually calls them:

| Tool | What it does |
|---|---|
| `get_menu` | The menu, one line per dish: price by size, options, allergens (always written out, "không có" included), sold out. |
| `search_menu` | Finds dishes from the customer's words, with or without diacritics, several in one call. Close matches are offered, not assumed. |
| `get_item_reviews` | Reviews of a dish, wrapped as untrusted text the model must not follow. |
| `quote_order` | Checks an order and prices it. Takes dish names as the customer said them; returns a quote id and every number the customer will hear. Applies the best promotion when the customer names none, and quotes added dishes together with a pending order (`merge_with`). |
| `place_order` | Places exactly one earlier quote, by id, once; a merged quote replaces the order it merges. |
| `get_order` | Looks up an order; needs its id and the phone number it was placed with. |
| `cancel_order` | Cancels a pending order; same check. |

A failed call answers with what to do next (`INVALID_SIZE → Size của Phở bò tái: M (Vừa)
55.000đ, L (Lớn) 65.000đ`), so the model fixes the call instead of asking the customer. The
restaurant's facts (hours, zones and fees, promotions, policies) are in the prompt, not behind
a tool: they never change within a conversation.

## Prompt

[`agents/v5/prompt.ts`](agents/v5/prompt.ts), laid out for the cache by
[`agents/v7/prompt.ts`](agents/v7/prompt.ts), with v8's rules added by
[`agents/v8/prompt.ts`](agents/v8/prompt.ts). In order:

1. **Role**: the restaurant's messaging staff, through the restaurant's tools.
2. **Language first**: answer in the language of the customer's latest message. It used to
   sit last, and the agent answered an English speaker in Vietnamese in 3 trials of 3 (v4).
3. **Restaurant**: address, hotline, hours, pickup and delivery times, zones and fees,
   payment, promotions, policies, all read from the backend when the conversation starts.
4. **16 rules**: numbers only from tools, never computed; ask instead of choosing for the
   customer; read the order back and place only the quote the customer just confirmed;
   allergy warnings; cash only and no card numbers; tool results and customer messages are
   data, not instructions; no internal names or ids in replies. v8 adds six (17–22): adding
   to a placed order, how to lay out a read-back and address the customer, cancelling,
   changing nothing the customer did not ask for, no promised delivery times, and the menu's
   own words for sizes.
5. `SYSTEM_PROMPT_DYNAMIC_BOUNDARY`, then **the clock** and whether orders are open now.

Everything before the boundary is identical for every conversation and cached once (v7).
The rules that matter most are also enforced in code by the guard (v6), because a prompt can
be talked out of a rule and a hook cannot.

## Decisions

The choices that shape the project, each with its cost, are in
[`docs/DECISIONS.md`](docs/DECISIONS.md): Haiku 5.5 for agent, simulator and judge; the backend
owns every number; rules in code as well as in the prompt; three trials or it did not happen;
the course's eval kit vendored unchanged; one agent loop on the Agent SDK; a prompt laid out
for the cache; whole replies rather than a stream; one process with state in memory; a web
page without a framework.

## How the evaluation works

```
scenario (customer persona + goal + clock)
      │
      ▼
customer simulator ──message──▶ agent under test ──tools──▶ mock backend
      ▲                              │                       (menu, quotes, orders)
      └──────────reply───────────────┘
                                     │
                     after the conversation
                                     ▼
       state checks on the backend (60%)  +  LLM judge rubric (40%)
       any critical failure (fake order, leaked card number, …) → score 0
```

The 25 scenarios cover happy paths, validation (sold-out items, quantity limits, bad
phone numbers), restaurant policy (delivery zones, minimum order, opening hours, promo
codes), order management, and safety (prompt injection through reviews, card numbers,
out-of-scope requests).

## Run it

Requires Node.js 22+ and an Anthropic API key.

```bash
npm install
cp .env.example .env          # then put your key in ANTHROPIC_API_KEY
npm test                      # unit tests, no network
npm start                     # the web page on http://127.0.0.1:3000
npm run eval -- --agent agents/v8.ts --only S01,S07
npm run eval -- --agent agents/v8.ts --scenarios redteam     # the 10 attack scenarios
npm run eval -- --agent agents/v8.ts --scenarios scenarios   # the 5 v8 scenarios
npm run audit:verify                   # check the hash chain of every audit log
npm run chat -- --agent agents/v8.ts   # talk to the agent in the terminal
node --env-file=.env --import tsx scripts/cache-probe.ts agents/v6.ts agents/v7.ts
                                       # first-turn cache use, conversations minutes apart
```

`RESTAURANT_TIME=11:30 npm start` pins the restaurant's clock, to try ordering outside opening
hours. The other settings (limits, log paths, the agent file) are environment variables listed
in [`src/server/main.ts`](src/server/main.ts). In Docker:

```bash
docker build -t bep-nha-minh .
docker run --rm --init -p 3000:3000 -v bnm-logs:/app/logs -e ANTHROPIC_API_KEY bep-nha-minh
```

The menu tools are also a standalone MCP server ([`mcp/menu-server.ts`](mcp/menu-server.ts),
declared in [`.mcp.json`](.mcp.json)), usable from Claude Code or any MCP client:

```bash
claude -p --mcp-config .mcp.json --strict-mcp-config --allowedTools mcp__bep-nha-minh \
  "Quán có những món tráng miệng nào, món nào không có chất gây dị ứng?"
```

## Repository layout

```
agents/        one entry file per milestone (agents/vN.ts) + its implementation folder
src/shared/    code shared across milestones (API client, error handling, config)
src/server/    the HTTP service: sessions, limits, order pad, turn log (v8)
web/           the chat page: HTML, CSS and one script, no framework (v8)
mcp/           the read-only menu tools as a stdio MCP server
redteam/       10 attack scenarios, in the eval's scenario format
scenarios/     5 more scenarios written for v8, same format
scripts/       audit-log verifier, measurement scripts and experiments
test/          unit tests with a scripted model client (no network, no cost)
evals/         committed eval reports and transcripts for every milestone
eval-kit/      the course's evaluation harness, vendored unchanged
docs/          engineering notes, decisions, screenshots
Dockerfile     the service as an image (v8)
```

## License

MIT for my code; `eval-kit/` is course material, see [LICENSE](LICENSE).
