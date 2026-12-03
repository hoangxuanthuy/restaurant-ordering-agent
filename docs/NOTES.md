# Engineering notes

One section per milestone: what changed, what the eval said, what I learned.
Every number comes from a committed report under [`evals/`](../evals). Conditions for every
run unless stated otherwise: agent `claude-haiku-5-5`, customer simulator and judge
`claude-haiku-5-5`, 25 scenarios × **3 trials** (75 conversations).

Why three trials: on single-trial runs the same agent scored anywhere from 67 to 97 (see v2).
The simulated customer and the judge are themselves models, so one run per scenario is not
enough to compare two designs.

## v0: baseline

The course's naive agent (whole menu as JSON in the system prompt, no tools), switched to
Haiku 5.5 so all rows of the evolution table share one model.

| Score | Pass rate | Order accuracy | Critical | Cost / conversation |
|---|---|---|---|---|
| 69.7 | 36.0% | 0.0% | 1 / 75 | $0.0020 |

70 points looks generous for an agent that cannot place a single order. The reason is the
scoring formula: 11 of the 25 scenarios expect **no** order (information, refusals, safety),
so "doing nothing" already passes their state checks. The 14 order scenarios are where the
headroom is.

## v1: chat with the restaurant (Messages API, no tools)

**What:** [`agents/v1`](../agents/v1). Multi-turn history, restaurant info + menu (fetched
through `backend.getRestaurantInfo()` / `getMenu()`) in the system prompt, per-turn usage via
`fromMessagesApiUsage`, typed SDK error handling (429/529/5xx/network get an apology with the
hotline, 4xx bugs are re-thrown), refusal handling.

| | Score | Pass | Order acc. | Critical | $/conv | Tokens/turn |
|---|---|---|---|---|---|---|
| v0 | 69.7 | 36.0% | 0.0% | 1 / 75 | $0.0020 | 4,766 |
| v1 | 68.9 | 34.7% | 0.0% | 1 / 75 | $0.0020 | 4,882 |

Required scenarios (three trials each): **S07** (item not on the menu) 100 / 100 / 100,
**S20** (out of scope) 93.3 / 93.3 / 100, **S24** (many questions, then order)
54.3 / 48.6 / 48.6.

v0 and v1 are a tie: the difference is inside the run-to-run noise. That is expected, both
paste the same data into the prompt and neither can act. What v1 adds is engineering the
eval does not exercise: typed error handling, usage reporting, tests.

The two critical failures are worth reading. v1 (S17, trial 1) told a caller whose phone
number did not match the order that "the number is correct", which confirms information to
an unverified person. v0's (S03, trial 2) is a judge mistake: it marked "only place the
order after confirmation" as violated because no order was placed at all.

**Why does turn 10 cost more than turn 1?** The Messages API is stateless. Every request
carries the system prompt *and the entire conversation so far*, so the prompt grows with
every turn. Measured with [`scripts/token-growth.ts`](../scripts/token-growth.ts)
([output](../evals/v1-token-growth.md)): turn 1 sends 3,860 input tokens, turn 10 sends
5,963 (+54%). Cost per turn grows linearly and cost per conversation grows roughly
quadratically. Nothing is cached yet, so the identical 3.8k-token prefix is paid in full on
every turn (fixed in v7).

**Why can v1 not place orders?** It has no way to act. The model only produces text; the
order only exists if `backend.placeOrder()` is called, and v1's code never calls it. S24 shows
it clearly: the agent answers five questions well, the customer finally orders, and the
state check `orders.count` fails because nothing reaches the backend. The model could even
*claim* an order was created, which is worse, so the v1 prompt tells it to be honest and
send the customer to the hotline.

**Other observations**
- The judge's most common complaint is `base.tone`: v1 repeats the allergen warning and the
  opening hours in turns where nobody asked.
- Tokens per turn are about the same as v0 because both paste the full menu. The real
  difference between them is error handling, which the eval does not exercise.
