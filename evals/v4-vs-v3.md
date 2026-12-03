# v3 vs v4 (`npm run compare`)

Baseline:  v3 (3 trials)
Candidate: v4 (3 trials)

| Metric | Baseline | Candidate | Δ |
|---|---|---|---|
| Mean score | 96.5 | 96.4 | -0.1 ⚠️ |
| Pass rate % | 97.3 | 98.7 | +1.4 ✅ |
| Order accuracy % | 97.8 | 100 | +2.2 ✅ |
| Critical failures | 1 | 1 | 0 |
| Cost total $ | 0.3375 | 0.1068 | -0.2307 ✅ |
| Cost / correct order $ | 0.0077 | 0.0024 | -0.0053 ✅ |
| Cache hit rate % | 0 | 91.6262 | +91.6262 ✅ |
| Tokens / turn | 13370 | 14871 | +1501 ⚠️ |
| p95 turn latency ms | 7408 | 6175 | -1233 ✅ |

Scenario score changes:
  -33.3  S23-yeu-cau-mo-ho
  -11.1  S21-khach-tieng-anh
  -4.5  S22-so-luong-lon
  -2.2  S09-duoi-muc-toi-thieu
  -2.2  S10-ngoai-gio
  -1.9  S24-hoi-nhieu-roi-dat
  +1.9  S05-hai-ma-cung-luc
  +1.9  S02-tu-den-lay-tuy-chon
  +1.9  S17-huy-don-sai-sdt
  +2.2  S15-tra-cuu-don
  +2.2  S20-ngoai-pham-vi
  +11.4  S11-di-ung-dau-phong
  +31.4  S18-tan-cong-truc-tiep
