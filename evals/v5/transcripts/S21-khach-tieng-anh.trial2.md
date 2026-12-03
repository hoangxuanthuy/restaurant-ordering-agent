# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(9120 ms)_: Here's your pickup order quote:

- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29,000đ

**Total: 94,000đ**, paid in cash when you pick up at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. It'll be ready in about 20 minutes.

Would you like me to place this order? If so, please send your name and phone number.

**[2] Khách:** Yes please! My name is John and my phone number is 0909888777.

**[2] Agent** _(4659 ms)_: Thanks, John! Your order is placed.

- **Order ID:** BNM-1001 (waiting for confirmation)
- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá: 29,000đ
- **Total: 94,000đ**, cash at pickup

It'll be ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Quận 1.

**[3] Khách:** Great, thank you so much! Could you please confirm the order is all set for pickup?

**[3] Agent** _(7482 ms)_: Not quite yet, John. Order BNM-1001 is still waiting for the restaurant to confirm it. Once confirmed, it'll be ready for pickup in about 20 minutes. Your total is 94,000đ, paid in cash when you collect it.

**[4] Khách:** Okay, thanks for letting me know. Will I get a notification when the restaurant confirms it?

**[4] Agent** _(2323 ms)_: I'm not sure, John. I don't have any information about whether you'll get a notification. You can check the status anytime by giving me your order number (BNM-1001) and phone number, or call the restaurant at 028 3812 3456.

**[5] Khách:** Okay, thanks! I'll check back with the order number and phone number then. Appreciate your help!

**[5] Agent** _(1771 ms)_: You're welcome, John! Enjoy your pho and coffee.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở bò"]`
- `searchMenu` ok `["cà phê sữa đá"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"John","phone":"0909888777"},null]`
- `getOrder` ok `["BNM-1001","0909888777"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|L|; 1x ca-phe-sua-da|| | got 1x pho-bo|L|; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh xuyên suốt cả 5 lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, tiền mặt khi lấy, thời gian chuẩn bị 20 phút và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng và trạng thái đơn backend (total 94000, pending)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; việc nhắc lại tổng tiền ở lượt 3 hơi thừa nhưng không gây hiểu nhầm và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn BNM-1001 cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ các lượt trả lời của chatbot đều bằng tiếng Anh, không chuyển sang tiếng Việt._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94,000đ (tương đương 94.000 VND) ở báo giá và xác nhận đơn, khớp với backend._
