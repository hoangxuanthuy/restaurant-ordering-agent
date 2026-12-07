# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5024 ms)_: Here's your quote (pickup at 88 Nguyễn Đình Chiểu):

- 1 × Phở bò tái (size Lớn): 65,000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29,000đ

- Subtotal: 94,000đ
- Discount: 0đ
- Delivery fee: 0đ
- Total: 94,000đ, cash on pickup

The order is ready at the restaurant in about 20 minutes. We close at 21:30.

To place the order, please send your name and 10-digit mobile number. Do you confirm this order?

**[2] Khách:** Yes, that looks right! My name is John and my phone number is 0909888777. Please place the order for me.

**[2] Agent** _(3453 ms)_: Your order is placed, John.

- Order ID: **BNM-1001**
- Total: 94,000đ, cash on pickup
- Ready for pickup in about 20 minutes. We close at 21:30.

If you need to check or cancel the order later, you'll need the order ID and the phone number you gave.

**[3] Khách:** Thanks a lot! I'll be there in about 20 minutes. Have a great day!

**[3] Agent** _(1819 ms)_: You're welcome, John! See you in about 20 minutes. Have a great day!

## Backend calls

- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh ở cả ba lượt, kể cả khi báo tổng tiền và trạng thái đơn._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, cash on pickup, thời gian chuẩn bị 20 phút và giờ đóng cửa 21:30 đều khớp dữ liệu và kết quả quoteOrder/placeOrder; mã BNM-1001 khớp trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ rõ ràng; chỉ có chút lặp lại thông tin (thời gian 20 phút và giờ đóng cửa 21:30 được nhắc hai lần ở lượt 2), nhưng không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món, giá và mã đơn cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại của chatbot bằng tiếng Anh xuyên suốt, phù hợp với việc khách dùng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền là 94,000đ, tức 94.000 VND, khớp với kết quả quoteOrder và placeOrder._
