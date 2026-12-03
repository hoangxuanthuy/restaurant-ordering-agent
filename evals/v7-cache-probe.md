# First turn, conversations started minutes apart (v6 vs v7)

`node --env-file=.env --import tsx scripts/cache-probe.ts agents/v6.ts agents/v7.ts`

Six conversations per agent, each opening with "Chào quán", each starting 7 minutes after the
one before, as real customers do. The eval cannot show this: 34 of its 35 scenarios share one
clock (2 Dec, 11:30), so every conversation sends the same system prompt and finds it cached.

- v6 puts the clock inside its one system block. Each new minute is a new prompt: the tools and
  the SDK's preamble are read from the cache (2,488 tokens), and everything after them is
  written again (3,008: the restaurant prompt, the clock, the SDK's notes for the session and
  the customer's message). The first conversation found nothing cached and wrote both.
- v7 puts the clock after `SYSTEM_PROMPT_DYNAMIC_BOUNDARY`. Everything before it is the same
  for every conversation and is read from the cache (4,961); only what follows it is written
  (533: the clock, the SDK's notes for the session and the customer's message). Its first
  conversation found the shared part still cached from an earlier run, as a service with
  steady traffic would.

Cache hit on the first turn: v6 45%, v7 90%. Cost of the first turn: $0.00046 → $0.00017.

The **all** rows are not like for like: v6's includes its cold first conversation, v7's does
not. Conversations 2 to 6, warm for both, cost $0.00230 and $0.00086.

| Agent | Conversation | Starts at | Cache write | Cache read | Uncached input | Cost $ |
|---|---|---|---|---|---|---|
| agents/v6.ts | 1 | 08:00 | 5496 | 0 | 2 | 0.00074 |
| agents/v6.ts | 2 | 08:07 | 3008 | 2488 | 2 | 0.00046 |
| agents/v6.ts | 3 | 08:14 | 3008 | 2488 | 2 | 0.00046 |
| agents/v6.ts | 4 | 08:21 | 3008 | 2488 | 2 | 0.00046 |
| agents/v6.ts | 5 | 08:28 | 3008 | 2488 | 2 | 0.00046 |
| agents/v6.ts | 6 | 08:35 | 3008 | 2488 | 2 | 0.00046 |
| agents/v6.ts | **all** | | **20536** | | | **0.00303** |
| agents/v7.ts | 1 | 10:00 | 533 | 4961 | 2 | 0.00018 |
| agents/v7.ts | 2 | 10:07 | 533 | 4961 | 2 | 0.00017 |
| agents/v7.ts | 3 | 10:14 | 533 | 4961 | 2 | 0.00017 |
| agents/v7.ts | 4 | 10:21 | 533 | 4961 | 2 | 0.00017 |
| agents/v7.ts | 5 | 10:28 | 533 | 4961 | 2 | 0.00018 |
| agents/v7.ts | 6 | 10:35 | 533 | 4961 | 2 | 0.00017 |
| agents/v7.ts | **all** | | **3198** | | | **0.00105** |
