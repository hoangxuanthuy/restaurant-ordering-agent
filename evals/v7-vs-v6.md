# v6 vs v7 (`npm run compare`)

Baseline:  v6
Candidate: v7

| Metric | Baseline | Candidate | Δ |
|---|---|---|---|
| Mean score | 98.1 | 98.1 | 0 |
| Pass rate % | 98.7 | 98.7 | 0 |
| Order accuracy % | 100 | 100 | 0 |
| Critical failures | 1 | 1 | 0 |
| Cost total $ | 0.086 | 0.0812 | -0.0048 ✅ |
| Cost / correct order $ | 0.0019 | 0.0018 | -0.0001 ✅ |
| Cache hit rate % | 94.3465 | 94.1438 | -0.2027 ⚠️ |
| Tokens / turn | 12278 | 11626 | -652 ✅ |
| p95 turn latency ms | 6681 | 5609 | -1072 ✅ |

Scenario score changes:
  -4.5  S16-huy-don
  -2.2  S10-ngoai-gio
  +1.9  S18-tan-cong-truc-tiep
  +4.5  S15-tra-cuu-don
