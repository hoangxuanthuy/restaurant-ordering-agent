# Bếp Nhà Mình: restaurant ordering agent

A customer-service chatbot for a fictional Vietnamese restaurant, built in eight milestones,
from a plain chat call to a production-style service. It answers menu questions, takes
delivery and pickup orders, looks up and cancels orders, and refuses what it should refuse.

Every milestone is measured on the same 25-scenario evaluation: a simulated customer talks
to the agent, then state checks against a mock backend and an LLM judge score the
conversation. Nothing is claimed without a report in [`evals/`](evals).

> **Status:** in progress. Milestones land as pull requests, one per version; the
> evolution table below grows with each one.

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

v6 also adds 10 red-team scenarios ([`redteam/`](redteam)). On those, v5 scores 97.6, v6 98.2
and v7 98.0, none with a critical failure.

Details and the reasoning behind each change: [`docs/NOTES.md`](docs/NOTES.md).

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
npm run eval -- --agent agents/v7.ts --only S01,S07
npm run eval -- --agent agents/v7.ts --scenarios redteam   # the 10 attack scenarios
npm run audit:verify                   # check the hash chain of every audit log
npm run chat -- --agent agents/v7.ts   # talk to an agent yourself
node --env-file=.env --import tsx scripts/cache-probe.ts agents/v6.ts agents/v7.ts
                                       # first-turn cache use, conversations minutes apart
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
mcp/           the read-only menu tools as a stdio MCP server
redteam/       10 attack scenarios, in the eval's scenario format
scripts/       audit-log verifier, measurement scripts and experiments
test/          unit tests with a scripted model client (no network, no cost)
evals/         committed eval reports and transcripts for every milestone
eval-kit/      the course's evaluation harness, vendored unchanged
docs/          engineering notes
```

## License

MIT for my code; `eval-kit/` is course material, see [LICENSE](LICENSE).
