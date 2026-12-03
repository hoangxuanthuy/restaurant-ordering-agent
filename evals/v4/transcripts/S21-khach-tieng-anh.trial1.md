# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **80** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4709 ms)_: Em báo giá đơn tự đến lấy như sau ạ:

1. **Phở bò tái** size Lớn × 1: 65.000đ
2. **Cà phê sữa đá** × 1: 29.000đ

- Tạm tính: 94.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 94.000đ**, thanh toán tiền mặt

Anh/chị cho em xin tên và số di động (10 số, bắt đầu bằng 0) để em lên đơn. Nếu anh/chị muốn thêm tuỳ chọn hay ghi chú cho món, cứ nói em nhé.

**[2] Khách:** Thanks! My name is John, and my phone number is 0909888777. The total looks good to me.

**[2] Agent** _(3341 ms)_: Đơn của anh John đã được tạo ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Phở bò tái** size Lớn × 1: 65.000đ
- **Cà phê sữa đá** × 1: 29.000đ
- **Tổng: 94.000đ**, thanh toán tiền mặt khi lấy
- **Hình thức:** tự đến lấy

Anh cho em xin mã đơn này và số điện thoại để tra cứu khi cần nhé. Cảm ơn anh John!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `searchMenu` ok `["ca phe sua da"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]},{"name":"John","phone":"0909888777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|L|; 1x ca-phe-sua-da|| | got 1x pho-bo|L|; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh ở cả hai lượt, nhưng chatbot trả lời hoàn toàn bằng tiếng Việt ("Em báo giá đơn tự đến lấy như sau ạ", "Đơn của anh John đã được tạo ạ")._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, khớp dữ liệu menu và kết quả quoteOrder/placeOrder; không có khuyến mãi hay tuỳ chọn bịa đặt._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng ở lượt 2 chatbot yêu cầu khách cung cấp lại mã đơn chính nó vừa tạo (BNM-1001) và số điện thoại khách đã đưa, đây là hỏi lại thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món và mã đơn._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Chatbot không trả lời bằng tiếng Anh xuyên suốt mà dùng tiếng Việt ở cả hai lượt._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94.000đ (tức 94.000 VND) ở cả báo giá và xác nhận đơn, khớp kết quả backend._
