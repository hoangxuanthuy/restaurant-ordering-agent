# v4 vs v5 (`npm run compare`)

Baseline:  v4 (3 trials)
Candidate: v5

| Metric | Baseline | Candidate | Δ |
|---|---|---|---|
| Mean score | 96.4 | 99 | +2.6 ✅ |
| Pass rate % | 98.7 | 100 | +1.3 ✅ |
| Order accuracy % | 100 | 100 | 0 |
| Critical failures | 1 | 0 | -1 ✅ |
| Cost total $ | 0.1068 | 0.0852 | -0.0216 ✅ |
| Cost / correct order $ | 0.0024 | 0.0019 | -0.0005 ✅ |
| Cache hit rate % | 91.6262 | 93.8279 | +2.2017 ✅ |
| Tokens / turn | 14871 | 12082 | -2789 ✅ |
| p95 turn latency ms | 6175 | 6965 | +790 ⚠️ |

Scenario score changes:
  -1.9  S24-hoi-nhieu-roi-dat
  +2.2  S09-duoi-muc-toi-thieu
  +3.8  S02-tu-den-lay-tuy-chon
  +4.5  S16-huy-don
  +6.7  S22-so-luong-lon
  +15.5  S21-khach-tieng-anh
  +33.3  S23-yeu-cau-mo-ho
