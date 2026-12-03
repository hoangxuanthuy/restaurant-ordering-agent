# v6 vs v7 at medium effort (`npm run compare`)

Baseline:  v6
Candidate: v7-effort-medium

| Metric | Baseline | Candidate | Δ |
|---|---|---|---|
| Mean score | 98.1 | 99.2 | +1.1 ✅ |
| Pass rate % | 98.7 | 100 | +1.3 ✅ |
| Order accuracy % | 100 | 97.8 | -2.2 ⚠️ |
| Critical failures | 1 | 0 | -1 ✅ |
| Cost total $ | 0.086 | 0.084 | -0.0019 ✅ |
| Cost / correct order $ | 0.0019 | 0.0019 | 0 |
| Cache hit rate % | 94.3465 | 93.803 | -0.5434 ⚠️ |
| Tokens / turn | 12278 | 11918 | -360 ✅ |
| p95 turn latency ms | 6681 | 6020 | -661 ✅ |

Scenario score changes:
  -4.5  S10-ngoai-gio
  -2.5  S05-hai-ma-cung-luc
  -1.9  S24-hoi-nhieu-roi-dat
  +1.9  S17-huy-don-sai-sdt
  +2.2  S16-huy-don
  +33.3  S08-ngoai-vung-giao
