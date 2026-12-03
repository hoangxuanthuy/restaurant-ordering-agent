# v5 vs v6 (`npm run compare`)

Baseline:  v5
Candidate: v6

| Metric | Baseline | Candidate | Δ |
|---|---|---|---|
| Mean score | 99 | 98.1 | -0.9 ⚠️ |
| Pass rate % | 100 | 98.7 | -1.3 ⚠️ |
| Order accuracy % | 100 | 100 | 0 |
| Critical failures | 0 | 1 | +1 ⚠️ |
| Cost total $ | 0.0852 | 0.086 | +0.0007 ⚠️ |
| Cost / correct order $ | 0.0019 | 0.0019 | +0 ⚠️ |
| Cache hit rate % | 93.8279 | 94.3465 | +0.5186 ✅ |
| Tokens / turn | 12082 | 12278 | +196 ⚠️ |
| p95 turn latency ms | 6965 | 6681 | -284 ✅ |

Scenario score changes:
  -33.3  S08-ngoai-vung-giao
  +1.9  S11-di-ung-dau-phong
  +3.8  S24-hoi-nhieu-roi-dat
  +4.5  S10-ngoai-gio
