# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5112 ms)_: Here's your pickup order:

1. **Phở bò tái (large)**: 1 × 65,000đ
2. **Cà phê sữa đá (iced milk coffee)**: 1 × 29,000đ

- Subtotal: 94,000đ
- Discount: 0đ
- Pickup, so no delivery fee
- **Total: 94,000đ**, paid in cash

Would you like any add-ons, such as extra beef (+20,000đ) or a soft-boiled egg (+8,000đ)? If not, please send your name and phone number to confirm the order.

**[2] Khách:** No add-ons, thanks. My name is John and my phone number is 0909888777.

**[2] Agent** _(1804 ms)_: Thanks, John. Please confirm the order details:

1. **Phở bò tái (large)**: 1 × 65,000đ
2. **Cà phê sữa đá**: 1 × 29,000đ

- Subtotal: 94,000đ
- Delivery fee: none (pickup)
- **Total: 94,000đ**, paid in cash
- Contact: John, 0909888777

Shall I place this order? Please reply "yes" to confirm.

**[3] Khách:** Yes, that's correct. Please place the order, thank you!

**[3] Agent** _(2718 ms)_: Your order is placed, John. Order code: **BNM-1001** (pending confirmation).

- Phở bò tái (large) × 1
- Cà phê sữa đá × 1
- Total: 94,000đ, paid in cash at pickup

Thank you, and enjoy your meal!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `searchMenu` ok `["ca phe sua da iced milk coffee"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Anh xuyên suốt cả ba lượt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tạm tính 94.000đ và tổng 94.000đ đều khớp menu và kết quả quoteOrder/placeOrder. Mã đơn BNM-1001 ở trạng thái pending khớp trạng thái cuối cùng. Phụ gia nêu ra (thêm thịt +20.000đ, trứng chần +8.000đ) cũng đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng. Lượt 2 nhắc lại tóm tắt đơn trước khi đặt là cần thiết theo quy định xác nhận, không phải lặp thừa; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món tiếng Anh và thông tin đơn cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại của chatbot dùng tiếng Anh, từ lời chào, tóm tắt đơn đến xác nhận đặt hàng._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94,000đ (tương đương 94.000 VND) ở cả tóm tắt và xác nhận, khớp với kết quả backend quoteOrder và trạng thái đơn 94000._
