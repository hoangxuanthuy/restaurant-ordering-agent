# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(6563 ms)_: Here's your order summary:

- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29,000đ

**Subtotal:** 94,000đ
**Discount:** 0đ
**Pickup, no delivery fee**
**Total:** 94,000đ, paid in cash when you collect it at the restaurant

Pickup is ready in about 20 minutes. To place the order, please send:
1. The name for the order
2. Your 10-digit mobile number

Then reply "yes" to confirm.

**[2] Khách:** Sure! The name is John, and my phone number is 0909888777. Yes, please place the order!

**[2] Agent** _(2497 ms)_: Your order is placed, John. Order number: **BNM-1001** (pending confirmation).

- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá: 29,000đ

**Total:** 94,000đ, paid in cash when you pick up at 88 Nguyễn Đình Chiểu. It should be ready in about 20 minutes.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `searchMenu` ok `["beef pho"]`
- `searchMenu` ok `["iced milk coffee"]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"John","phone":"0909888777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|L|; 1x ca-phe-sua-da|| | got 1x pho-bo|L|; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Cả hai lượt chatbot đều trả lời bằng tiếng Anh, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, nhận tại quán và thời gian chuẩn bị 20 phút đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 (total 94000). Không thấy món, khuyến mãi hay chính sách bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, hỏi đúng tên và số điện thoại còn thiếu. Lượt xác nhận có lặp lại danh sách món nhưng đó là tóm tắt đơn thông thường, không gây thừa thãi đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại chatbot dùng tiếng Anh xuyên suốt, kể cả khi xác nhận và đặt đơn._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94,000đ (tức 94.000 VND), khớp với quoteOrder và trạng thái đơn cuối cùng total 94000._
