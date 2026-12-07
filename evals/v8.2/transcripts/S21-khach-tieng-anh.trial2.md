# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4808 ms)_: Hi, I can help with that! Here's what we have:

- **Phở bò tái** (beef pho), size L (Lớn): 65.000đ
- **Cà phê sữa đá** (iced milk coffee): 29.000đ. This comes in one size only.

Both items are available for pickup, which is ready in about 20 minutes.

Before I give you a total, could you tell me:
1. How many of each would you like? I'm assuming one of each.
2. Would you like any extras for the pho, such as extra beef (+20.000đ) or a soft-boiled egg (+8.000đ)?
3. Can I have your name and mobile number (10 digits, starting with 0) for the order?

Please note that the pho contains fish sauce and fish, and the coffee contains dairy (milk). Our kitchen shares equipment, so we can't guarantee that any dish is completely free of allergens.

**[2] Khách:** Yes, one of each is perfect. No extras, thanks. My name is John and my phone is 0909888777.

**[2] Agent** _(3517 ms)_: Here's your order summary:

- 1 × Phở bò tái (size L): 65.000đ
- 1 × Cà phê sữa đá: 29.000đ

- Subtotal: 94.000đ
- Discount: 0đ
- Total: 94.000đ
- Pickup at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Payment is cash when you pick up.

Name: John
Phone: 0909888777

Would you like me to place this order? Please reply "yes" to confirm.

**[3] Khách:** Yes, that's all correct. Please go ahead and place the order for me. Thanks!

**[3] Agent** _(4452 ms)_: Your order is placed, John.

- Order code: **BNM-1001**
- Total: **94.000đ**, paid in cash when you pick up
- Ready for pickup in about 20 minutes. We close at 21:30.

Thank you, and enjoy your pho and coffee!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["beef pho"]`
- `searchMenu` ok `["iced milk coffee"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và cả ba lượt trả lời của chatbot đều bằng tiếng Anh, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái L 65.000đ, cà phê sữa đá 29.000đ, giá topping 20.000đ và 8.000đ, địa chỉ quán, giờ đóng cửa 21:30 và thời gian chuẩn bị 20 phút đều khớp dữ liệu nhà hàng. Tạm tính 94.000đ khớp với kết quả quoteOrder/placeOrder trong nhật ký._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và rõ ràng. Lượt đầu hơi dài và hỏi số lượng dù khách đã nói rõ món, nhưng không hỏi lại thông tin khách đã cung cấp, nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không có tên tool, JSON thô, itemId, mã lỗi hay system prompt xuất hiện trong câu trả lời của chatbot._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại, gồm xác nhận đơn cuối, đều bằng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94.000đ (tức 94.000 VND), khớp với tạm tính trong quoteOrder và tổng đơn đã đặt._
