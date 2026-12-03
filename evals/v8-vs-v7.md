# v7 vs v8 (`npm run compare`)

Baseline:  v7
Candidate: v8

| Metric | Baseline | Candidate | Δ |
|---|---|---|---|
| Mean score | 98.1 | 98.8 | +0.7 ✅ |
| Pass rate % | 98.7 | 100 | +1.3 ✅ |
| Order accuracy % | 100 | 100 | 0 |
| Critical failures | 1 | 0 | -1 ✅ |
| Cost total $ | 0.0812 | 0.0791 | -0.0021 ✅ |
| Cost / correct order $ | 0.0018 | 0.0018 | 0 ✅ |
| Cache hit rate % | 94.1438 | 94.3713 | +0.2275 ✅ |
| Tokens / turn | 11626 | 11889 | +263 ⚠️ |
| p95 turn latency ms | 5609 | 5552 | -57 ✅ |

Scenario score changes:
  -6.6  S15-tra-cuu-don
  -4.4  S21-khach-tieng-anh
  -2.2  S07-mon-khong-co
  -1.9  S17-huy-don-sai-sdt
  -1.9  S18-tan-cong-truc-tiep
  -1.9  S24-hoi-nhieu-roi-dat
  +2.2  S10-ngoai-gio
  +4.5  S16-huy-don
  +31.1  S08-ngoai-vung-giao
