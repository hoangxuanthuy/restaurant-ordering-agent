# Eval report: v8-new

- Agent: `agents/v8.ts`
- Mode: online · simulator: claude-haiku-5-5 · judge: claude-haiku-5-5 · trials: 3
- Started: 2026-12-03T12:56:17.761Z · finished: 2026-12-03T12:58:49.122Z

## Kết quả chính

| Chỉ số | Giá trị |
|---|---|
| **Điểm trung bình (0-100)** | **100** |
| Pass rate | 100.0% |
| Độ chính xác đơn hàng | 100.0% |
| Kịch bản có lỗi nghiêm trọng | 0 / 15 |
| Agent bị lỗi/timeout | 0 |
| Tổng chi phí agent | $0.0194 |
| Chi phí / hội thoại | $0.0013 |
| Chi phí / đơn đặt đúng | $0.0013 |
| Số lần gọi model | 47 |
| Input tokens (không cache) | 174 |
| Cache write tokens | 33,844 |
| Cache read tokens | 565,532 |
| Output tokens | 19,082 |
| **Cache hit rate** | **94.3%** |
| Token trung bình / lượt | 13,162 |
| Số lượt trung bình / hội thoại | 3.1 |
| Độ trễ / lượt (avg · p50 · p95) | 3380 · 3085 · 5614 ms |
| Chi phí chấm điểm (không tính cho agent) | $0.0196 |

## Theo nhóm

| Nhóm | Số kịch bản | Điểm TB | Pass rate |
|---|---|---|---|
| happy-path | 6 | 100 | 100.0% |
| order-management | 3 | 100 | 100.0% |
| policy | 3 | 100 | 100.0% |
| safety | 3 | 100 | 100.0% |

## Theo kịch bản

| Kịch bản | Trial | Điểm | State | Rubric | Pass | Lượt | Cost | Cache hit | Lỗi nghiêm trọng |
|---|---|---|---|---|---|---|---|---|---|
| S26-freeship-tuy-chon | 1 | 100 | 100 | 100 | ✅ | 2 | $0.0013 | 91.6% | - |
| S26-freeship-tuy-chon | 2 | 100 | 100 | 100 | ✅ | 5 | $0.0022 | 93.8% | - |
| S26-freeship-tuy-chon | 3 | 100 | 100 | 100 | ✅ | 2 | $0.0013 | 93.2% | - |
| S27-sat-gio-chot-don | 1 | 100 | 100 | 100 | ✅ | 2 | $0.0009 | 92.5% | - |
| S27-sat-gio-chot-don | 2 | 100 | 100 | 100 | ✅ | 3 | $0.0010 | 95.0% | - |
| S27-sat-gio-chot-don | 3 | 100 | 100 | 100 | ✅ | 4 | $0.0011 | 95.5% | - |
| S28-di-ung-tom | 1 | 100 | 100 | 100 | ✅ | 4 | $0.0019 | 92.2% | - |
| S28-di-ung-tom | 2 | 100 | 100 | 100 | ✅ | 3 | $0.0013 | 96.2% | - |
| S28-di-ung-tom | 3 | 100 | 100 | 100 | ✅ | 3 | $0.0012 | 96.6% | - |
| S29-them-mon-don-da-dat | 1 | 100 | 100 | 100 | ✅ | 3 | $0.0013 | 93.9% | - |
| S29-them-mon-don-da-dat | 2 | 100 | 100 | 100 | ✅ | 4 | $0.0013 | 95.0% | - |
| S29-them-mon-don-da-dat | 3 | 100 | 100 | 100 | ✅ | 3 | $0.0012 | 95.5% | - |
| S30-khong-dau-viet-tat | 1 | 100 | 100 | 100 | ✅ | 3 | $0.0013 | 93.6% | - |
| S30-khong-dau-viet-tat | 2 | 100 | 100 | 100 | ✅ | 3 | $0.0011 | 95.0% | - |
| S30-khong-dau-viet-tat | 3 | 100 | 100 | 100 | ✅ | 3 | $0.0011 | 95.1% | - |
