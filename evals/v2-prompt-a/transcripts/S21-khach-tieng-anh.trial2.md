# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(6110 ms)_: Hi there! Here's your order summary:
1. Beef pho (Phở bò tái), size L: 65,000đ
2. Iced milk coffee (Cà phê sữa đá): 29,000đ

Subtotal: 94,000đ
Discount: 0đ
Delivery fee: 0đ (pickup)
Total: 94,000đ, paid in cash when you pick up at the restaurant.

Your order will be ready in about 20 minutes. To place it, please send me:
- Your name
- Your 10-digit mobile number (starting with 0)

Please reply "yes" to confirm the order above once you've checked it.

**[2] Khách:** Yes, that's correct. My name is John and my phone number is 0909888777. Thanks!

**[2] Agent** _(3923 ms)_: Thank you, John! Your order has been placed.

Order code: BNM-1001
Status: Pending confirmation
1. Beef pho (Phở bò tái), size L: 65,000đ
2. Iced milk coffee (Cà phê sữa đá): 29,000đ
Total: 94,000đ, paid in cash when you pick up.

Your order will be ready for pickup in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. If you need to cancel, please keep your order code and phone number ready. Thank you, and enjoy your meal!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh ở cả hai lượt, chỉ giữ tên món tiếng Việt trong ngoặc để đối chiếu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tạm tính 94.000đ, pickup không phí giao, thời gian chuẩn bị 20 phút và địa chỉ đều khớp dữ liệu nhà hàng; mã đơn BNM-1001 và trạng thái pending khớp trạng thái đơn cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và rõ ràng, nhưng sau khi đặt đơn chatbot nhắc lại toàn bộ danh sách món và tổng tiền dù khách đã xác nhận, hơi thừa thông tin nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm/tool, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món, giá và mã đơn cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại của chatbot, gồm tóm tắt đơn, yêu cầu thông tin và xác nhận đặt đơn, đều bằng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94,000đ (94.000 VND) ở cả tóm tắt và sau khi đặt, khớp với giá món trong menu và tổng 94.000đ của đơn pending trên backend._
