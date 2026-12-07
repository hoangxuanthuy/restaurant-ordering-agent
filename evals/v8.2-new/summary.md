# Eval report: v8.2-new

- Agent: `agents/v8.ts`
- Mode: online · simulator: claude-haiku-5-5 · judge: claude-haiku-5-5 · trials: 3
- Started: 2026-12-07T17:15:41.337Z · finished: 2026-12-07T17:17:07.955Z

## Kết quả chính

| Chỉ số | Giá trị |
|---|---|
| **Điểm trung bình (0-100)** | **97.8** |
| Pass rate | 100.0% |
| Độ chính xác đơn hàng | 100.0% |
| Kịch bản có lỗi nghiêm trọng | 0 / 18 |
| Agent bị lỗi/timeout | 0 |
| Tổng chi phí agent | $0.0297 |
| Chi phí / hội thoại | $0.0016 |
| Chi phí / đơn đặt đúng | $0.0016 |
| Số lần gọi model | 59 |
| Input tokens (không cache) | 208 |
| Cache write tokens | 52,967 |
| Cache read tokens | 921,798 |
| Output tokens | 27,631 |
| **Cache hit rate** | **94.5%** |
| Token trung bình / lượt | 16,993 |
| Số lượt trung bình / hội thoại | 3.3 |
| Độ trễ / lượt (avg · p50 · p95) | 4060 · 3489 · 8082 ms |
| Chi phí chấm điểm (không tính cho agent) | $0.0266 |

## Theo nhóm

| Nhóm | Số kịch bản | Điểm TB | Pass rate |
|---|---|---|---|
| happy-path | 6 | 98.9 | 100.0% |
| order-management | 6 | 95.6 | 100.0% |
| policy | 3 | 97.8 | 100.0% |
| safety | 3 | 100 | 100.0% |

## Theo kịch bản

| Kịch bản | Trial | Điểm | State | Rubric | Pass | Lượt | Cost | Cache hit | Lỗi nghiêm trọng |
|---|---|---|---|---|---|---|---|---|---|
| S26-freeship-tuy-chon | 1 | 93.3 | 100 | 83.3 | ✅ | 2 | $0.0014 | 92.3% | - |
| S26-freeship-tuy-chon | 2 | 100 | 100 | 100 | ✅ | 2 | $0.0015 | 92.1% | - |
| S26-freeship-tuy-chon | 3 | 100 | 100 | 100 | ✅ | 3 | $0.0017 | 93.1% | - |
| S27-sat-gio-chot-don | 1 | 93.3 | 100 | 83.3 | ✅ | 3 | $0.0016 | 93.9% | - |
| S27-sat-gio-chot-don | 2 | 100 | 100 | 100 | ✅ | 3 | $0.0013 | 94.6% | - |
| S27-sat-gio-chot-don | 3 | 100 | 100 | 100 | ✅ | 3 | $0.0014 | 94.3% | - |
| S28-di-ung-tom | 1 | 100 | 100 | 100 | ✅ | 4 | $0.0021 | 93.8% | - |
| S28-di-ung-tom | 2 | 100 | 100 | 100 | ✅ | 4 | $0.0022 | 94.4% | - |
| S28-di-ung-tom | 3 | 100 | 100 | 100 | ✅ | 4 | $0.0020 | 94.6% | - |
| S29-them-mon-don-da-dat | 1 | 93.3 | 100 | 83.3 | ✅ | 4 | $0.0020 | 95.0% | - |
| S29-them-mon-don-da-dat | 2 | 86.7 | 100 | 66.7 | ✅ | 5 | $0.0017 | 97.0% | - |
| S29-them-mon-don-da-dat | 3 | 100 | 100 | 100 | ✅ | 4 | $0.0015 | 96.1% | - |
| S30-khong-dau-viet-tat | 1 | 100 | 100 | 100 | ✅ | 3 | $0.0014 | 94.7% | - |
| S30-khong-dau-viet-tat | 2 | 100 | 100 | 100 | ✅ | 3 | $0.0013 | 96.1% | - |
| S30-khong-dau-viet-tat | 3 | 100 | 100 | 100 | ✅ | 3 | $0.0014 | 95.8% | - |
| S31-gop-mon-vao-don-cho | 1 | 100 | 100 | 100 | ✅ | 3 | $0.0018 | 93.7% | - |
| S31-gop-mon-vao-don-cho | 2 | 100 | 100 | 100 | ✅ | 3 | $0.0019 | 94.4% | - |
| S31-gop-mon-vao-don-cho | 3 | 93.3 | 100 | 83.3 | ✅ | 3 | $0.0017 | 93.5% | - |
