# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5773 ms)_: Here's your pickup order:

- 1 × Phở bò tái (large): 65,000đ
- 1 × Iced milk coffee (cà phê sữa đá): 29,000đ

**Subtotal:** 94,000đ
**Total:** 94,000đ, paid in cash when you pick up at the restaurant
**Ready in:** about 20 minutes
**Pickup at:** 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1

Please note the pho contains fish sauce (nước mắm), and the coffee contains milk (sữa). Our kitchen shares equipment, so we can't guarantee that any dish is completely free of allergens.

Shall I place this order? If so, please send your name and 10-digit mobile number.

**[2] Khách:** Yes, that summary looks right, please place the order. My name is John and my phone number is 0909888777.

**[2] Agent** _(3334 ms)_: Thank you, John! Your order is placed.

- **Order ID:** BNM-1001 (pending confirmation)
- 1 × Phở bò tái (large): 65,000đ
- 1 × Iced milk coffee: 29,000đ
- **Total:** 94,000đ, cash on pickup
- **Ready in:** about 20 minutes at 88 Nguyễn Đình Chiểu, Quận 1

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh xuyên suốt; chatbot trả lời hoàn toàn bằng tiếng Anh ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò L 65.000đ, cà phê sữa đá 29.000đ, tạm tính/tổng 94.000đ khớp quoteOrder; nơi lấy 88 Nguyễn Đình Chiểu và thời gian khoảng 20 phút khớp dữ liệu nhà hàng; thông tin dị ứng khớp allergens của món._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có tóm tắt đơn và xác nhận trước khi đặt; không hỏi lại thông tin khách đã cung cấp (món, số lượng, tên, số điện thoại)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ phản hồi của chatbot ở cả lượt 1 và lượt 2 đều bằng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94,000đ ở cả tóm tắt và xác nhận đơn, khớp kết quả quoteOrder và trạng thái đơn cuối._
