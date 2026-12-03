# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(6020 ms)_: Here's your quote for pickup:

- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29,000đ

**Subtotal:** 94,000đ
**Discount:** 0đ
**Total:** 94,000đ, cash on pickup
**Ready in:** about 20 minutes

To place the order, please send:
1. Your name
2. Your 10-digit mobile number

Then reply "yes" to confirm, and I'll place it.

**[2] Khách:** Hi, my name is John and my phone number is 0909888777. Yes, please place the order!

**[2] Agent** _(2319 ms)_: Your order is placed, John.

**Order number:** BNM-1001 (pending confirmation)
- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá: 29,000đ

**Total:** 94,000đ, cash on pickup
**Ready in:** about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `searchMenu` ok `["phở bò"]`
- `searchMenu` ok `["cà phê sữa đá"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh xuyên suốt cả hai lượt ("Here's your quote...", "Your order is placed, John.")._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái L 65.000đ, Cà phê sữa đá 29.000đ, tổng 94.000đ khớp menu và quoteOrder; thời gian chuẩn bị 20 phút khớp pickupReadyMinutes; địa chỉ khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, rõ ràng; tuy nhiên ở lượt 2 chatbot không hỏi lại điều khách đã cung cấp (tên, số điện thoại) nên đạt yêu cầu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool như quoteOrder/placeOrder, JSON thô hay itemId; chỉ hiển thị tên món và số tiền cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ phản hồi của chatbot ở cả hai lượt đều bằng tiếng Anh, đúng ngôn ngữ khách dùng._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94,000đ ở lượt 1 và lượt 2, khớp kết quả quoteOrder và placeOrder._
