# v7-new vs v8-new (`npm run compare`)

Baseline:  v7-new
Candidate: v8-new

| Metric | Baseline | Candidate | Δ |
|---|---|---|---|
| Mean score | 95.1 | 100 | +4.9 ✅ |
| Pass rate % | 93.3 | 100 | +6.7 ✅ |
| Order accuracy % | 93.3 | 100 | +6.7 ✅ |
| Critical failures | 0 | 0 | 0 |
| Cost total $ | 0.021 | 0.0194 | -0.0015 ✅ |
| Cost / correct order $ | 0.0015 | 0.0013 | -0.0002 ✅ |
| Cache hit rate % | 94.0381 | 94.3261 | +0.2879 ✅ |
| Tokens / turn | 12760 | 13162 | +402 ⚠️ |
| p95 turn latency ms | 7744 | 5614 | -2130 ✅ |

Scenario score changes:
  +2.2  S27-sat-gio-chot-don
  +22.2  S26-freeship-tuy-chon
