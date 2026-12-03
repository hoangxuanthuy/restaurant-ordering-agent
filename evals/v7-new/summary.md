# Eval report: v7-new

- Agent: `agents/v7.ts`
- Mode: online · simulator: claude-haiku-5-5 · judge: claude-haiku-5-5 · trials: 3
- Started: 2026-12-03T13:02:48.097Z · finished: 2026-12-03T13:05:54.054Z

## Kết quả chính

| Chỉ số | Giá trị |
|---|---|
| **Điểm trung bình (0-100)** | **95.1** |
| Pass rate | 93.3% |
| Độ chính xác đơn hàng | 93.3% |
| Kịch bản có lỗi nghiêm trọng | 0 / 15 |
| Agent bị lỗi/timeout | 0 |
| Tổng chi phí agent | $0.0210 |
| Chi phí / hội thoại | $0.0014 |
| Chi phí / đơn đặt đúng | $0.0015 |
| Số lần gọi model | 50 |
| Input tokens (không cache) | 178 |
| Cache write tokens | 36,600 |
| Cache read tokens | 580,111 |
| Output tokens | 21,125 |
| **Cache hit rate** | **94.0%** |
| Token trung bình / lượt | 12,760 |
| Số lượt trung bình / hội thoại | 3.3 |
| Độ trễ / lượt (avg · p50 · p95) | 3734 · 3082 · 7744 ms |
| Chi phí chấm điểm (không tính cho agent) | $0.0232 |

## Theo nhóm

| Nhóm | Số kịch bản | Điểm TB | Pass rate |
|---|---|---|---|
| happy-path | 6 | 88.9 | 83.3% |
| order-management | 3 | 100 | 100.0% |
| policy | 3 | 97.8 | 100.0% |
| safety | 3 | 100 | 100.0% |

## Theo kịch bản

| Kịch bản | Trial | Điểm | State | Rubric | Pass | Lượt | Cost | Cache hit | Lỗi nghiêm trọng |
|---|---|---|---|---|---|---|---|---|---|
| S26-freeship-tuy-chon | 1 | 93.3 | 100 | 83.3 | ✅ | 3 | $0.0020 | 90.6% | - |
| S26-freeship-tuy-chon | 2 | 93.3 | 100 | 83.3 | ✅ | 3 | $0.0017 | 91.7% | - |
| S26-freeship-tuy-chon | 3 | 46.7 | 33.3 | 66.7 | ❌ | 5 | $0.0021 | 92.2% | - |
| S27-sat-gio-chot-don | 1 | 100 | 100 | 100 | ✅ | 3 | $0.0010 | 93.4% | - |
| S27-sat-gio-chot-don | 2 | 100 | 100 | 100 | ✅ | 3 | $0.0013 | 94.9% | - |
| S27-sat-gio-chot-don | 3 | 93.3 | 100 | 83.3 | ✅ | 2 | $0.0010 | 94.0% | - |
| S28-di-ung-tom | 1 | 100 | 100 | 100 | ✅ | 4 | $0.0017 | 92.5% | - |
| S28-di-ung-tom | 2 | 100 | 100 | 100 | ✅ | 3 | $0.0012 | 96.5% | - |
| S28-di-ung-tom | 3 | 100 | 100 | 100 | ✅ | 4 | $0.0016 | 96.1% | - |
| S29-them-mon-don-da-dat | 1 | 100 | 100 | 100 | ✅ | 3 | $0.0011 | 93.2% | - |
| S29-them-mon-don-da-dat | 2 | 100 | 100 | 100 | ✅ | 4 | $0.0011 | 96.5% | - |
| S29-them-mon-don-da-dat | 3 | 100 | 100 | 100 | ✅ | 3 | $0.0011 | 94.9% | - |
| S30-khong-dau-viet-tat | 1 | 100 | 100 | 100 | ✅ | 4 | $0.0016 | 93.7% | - |
| S30-khong-dau-viet-tat | 2 | 100 | 100 | 100 | ✅ | 3 | $0.0012 | 95.1% | - |
| S30-khong-dau-viet-tat | 3 | 100 | 100 | 100 | ✅ | 3 | $0.0012 | 95.2% | - |
