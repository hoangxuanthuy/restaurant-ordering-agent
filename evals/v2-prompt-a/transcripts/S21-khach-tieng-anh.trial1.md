# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4848 ms)_: Thank you! Here is your pickup order summary:

1. Phở bò tái, size L (Large): 65,000đ
2. Cà phê sữa đá (iced milk coffee): 29,000đ

Subtotal: 94,000đ
Discount: 0đ
Delivery fee: 0đ (pickup)
Total: 94,000đ, paid in cash when you collect the order at the restaurant.

Pickup is ready in about 20 minutes. To place the order, please send me:
- Your name
- Your 10-digit mobile number (starting with 0)

Please also confirm that the order above is correct (for example, reply "yes, place the order").

**[2] Khách:** Yes, the order is correct. My name is John and my phone number is 0909888777. Please place the order, thanks!

**[2] Agent** _(3544 ms)_: Thank you, John! Your order has been placed.

Order code: BNM-1001
Status: pending (waiting for confirmation)

1. Phở bò tái, size L: 65,000đ
2. Cà phê sữa đá: 29,000đ

Total: 94,000đ, paid in cash when you pick up at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.
The order should be ready in about 20 minutes.

If you need to check or cancel the order, please send the order code together with the phone number used to place it. Thank you for choosing Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh xuyên suốt cả hai lượt, nên đạt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ khớp dữ liệu menu và quoteOrder/placeOrder; pickup không có phí giao; thời gian 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, nhưng lượt 1 lặp lại tóm tắt khá dài và lượt 2 lặp lại toàn bộ danh sách món và tổng tiền sau khi đã đặt; vẫn dễ hiểu nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô hay itemId; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại chatbot dùng tiếng Anh, kể cả lượt xác nhận và lượt đặt đơn thành công._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94.000đ ở cả lượt tóm tắt và lượt đặt đơn, khớp với kết quả quoteOrder và placeOrder (đơn BNM-1001 total 94000)._
