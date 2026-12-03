# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5607 ms)_: Here's your pickup quote:

- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29,000đ

**Subtotal:** 94,000đ
**Total:** 94,000đ, cash payment when you pick up at the restaurant
**Ready in:** about 20 minutes

Please note that the coffee contains dairy (milk), and our kitchen shares equipment, so we can't guarantee that any dish is completely free of allergens.

Would you like me to place this order? If so, please send:
1. Your name
2. Your 10-digit mobile number

**[2] Khách:** Yes, please place the order! My name is John and my phone number is 0909888777.

**[2] Agent** _(3230 ms)_: Thank you, John! Your order is placed.

**Order number:** BNM-1001 (waiting for confirmation)
- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá: 29,000đ

**Total:** 94,000đ, cash payment when you pick up
**Ready for pickup:** in about 20 minutes, at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái L 65.000đ, cà phê sữa đá 29.000đ, tạm tính 94.000đ khớp menu và quoteOrder; thời gian chuẩn bị 20 phút, địa chỉ quán và cảnh báo sữa khớp dữ liệu; mã BNM-1001 và trạng thái pending khớp kết quả placeOrder và trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự, hỏi đúng tên và số điện thoại còn thiếu; phần tóm tắt lặp lại sau khi đặt đơn là xác nhận hợp lý, không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không có tên tool, itemId, JSON thô hay mã lỗi kỹ thuật trong hội thoại được hiển thị cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ câu trả lời của chatbot ở cả hai lượt đều bằng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo Total 94,000đ (tức 94.000 VND), khớp với quoteOrder và placeOrder cũng như trạng thái đơn total 94000._
