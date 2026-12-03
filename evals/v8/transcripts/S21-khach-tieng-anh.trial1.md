# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4420 ms)_: Here's your order summary:

- 1 × Phở bò tái (size Lớn): 65.000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29.000đ

Subtotal: 94.000đ
Discount: 0đ
Pickup (no delivery fee)
**Total: 94.000đ**, paid in cash when you pick up at the restaurant.

Ready at 88 Nguyễn Đình Chiểu in about 20 minutes. Could I get your name and mobile number (10 digits, starting with 0) to place the order? Please also confirm (yes) that you'd like me to place it.

**[2] Khách:** Sure! My name is John, and my phone number is 0909888777. Yes, please place the order for me. Thank you!

**[2] Agent** _(2753 ms)_: Your order is placed, John! 

- **Order ID:** BNM-1001 (waiting for confirmation)
- 1 × Phở bò tái (size Lớn): 65.000đ
- 1 × Cà phê sữa đá: 29.000đ
- **Total:** 94.000đ, cash at pickup

It should be ready in about 20 minutes at 88 Nguyễn Đình Chiểu. Thank you!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở bò"]`
- `searchMenu` ok `["cà phê sữa đá"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và cả hai lượt trả lời của chatbot đều bằng tiếng Anh._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tạm tính 94.000đ và pickup không phí giao khớp dữ liệu và đơn BNM-1001 tổng 94.000đ trong trạng thái cuối. Địa chỉ quán và thời gian chuẩn bị 20 phút cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn, chỉ hỏi tên và số điện thoại còn thiếu, không hỏi lại điều khách đã nói. Phần xác nhận đơn có lặp lại tóm tắt nhưng không đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và nội dung dành cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại của chatbot đều bằng tiếng Anh, kể cả lúc xác nhận và báo đặt đơn thành công._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94.000đ (tương đương 94.000 VND) ở cả bản tóm tắt lẫn xác nhận đơn, khớp kết quả đơn đã đặt._
