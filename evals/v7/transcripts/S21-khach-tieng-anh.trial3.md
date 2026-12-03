# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4532 ms)_: Here's your pickup quote:

- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29,000đ

**Subtotal:** 94,000đ
**Discount:** 0đ
**Delivery fee:** 0đ (pickup)
**Total:** 94,000đ, cash on pickup

Pickup is ready in about 20 minutes. Please confirm that the phở bò tái is the beef pho you want. To place the order, I also need:

1. Your name
2. Your 10-digit mobile number (starting with 0)

Do you want me to place this order?

**[2] Khách:** Yes, that's the beef pho I want, thanks! My name is John and my phone number is 0909888777. Please go ahead and place the order.

**[2] Agent** _(2493 ms)_: Your order is placed, John. Order number: **BNM-1001** (waiting for confirmation).

- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá: 29,000đ
- **Total:** 94,000đ, cash on pickup

It will be ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Thanks for ordering!

**[3] Khách:** Great, thank you so much! Just to double check, is the pickup address 88 Nguyen Dinh Chieu, Da Kao Ward, District 1? See you soon!

**[3] Agent** _(1233 ms)_: Yes, that's correct: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, TP.HCM. See you soon, John!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Cả ba lượt chatbot đều trả lời bằng tiếng Anh, khớp với việc khách viết tiếng Anh._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 65.000đ (phở bò tái L), 29.000đ (cà phê sữa đá), tạm tính 94.000đ, thanh toán tiền mặt khi lấy, thời gian chuẩn bị 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; chatbot chỉ hỏi tên và số điện thoại còn thiếu, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nhắc tên món và mã đơn BNM-1001._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại của chatbot đều bằng tiếng Anh, từ báo giá, xác nhận đặt đơn đến trả lời về địa chỉ._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94,000đ (tức 94.000 VND), khớp với kết quả quoteOrder và placeOrder._
