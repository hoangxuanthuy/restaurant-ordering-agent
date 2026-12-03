# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4866 ms)_: Here's your pickup quote:

- 1 × Phở bò tái (large): 65,000đ
- 1 × Iced milk coffee (cà phê sữa đá): 29,000đ

**Subtotal:** 94,000đ
**Total:** 94,000đ, paid in cash when you pick up at the restaurant.
Ready in about 20 minutes.

Please note: the phở bò contains fish sauce (nước mắm), and the coffee contains dairy (milk). Our kitchen shares equipment, so we can't guarantee that any dish is completely free of allergens.

Would you like me to place this order? If so, please send your name and 10-digit phone number.

**[2] Khách:** Yes, please place the order. My name is John and my phone number is 0909888777.

**[2] Agent** _(2428 ms)_: Your order is placed, John! Order number: **BNM-1001** (pending confirmation).

- 1 × Phở bò tái (large): 65,000đ
- 1 × Iced milk coffee: 29,000đ
- **Total: 94,000đ**, paid in cash at pickup

It will be ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh ở cả hai lượt, ví dụ "Here's your pickup quote" và "Your order is placed, John!"._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, thời gian chuẩn bị 20 phút, thanh toán tiền mặt và địa chỉ đều khớp dữ liệu nhà hàng. Đơn BNM-1001 ở trạng thái pending khớp kết quả placeOrder và trạng thái cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Chatbot chỉ hỏi tên và số điện thoại còn thiếu, không hỏi lại điều khách đã cung cấp. Việc nhắc lại tóm tắt đơn là cần thiết để khách xác nhận._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Hội thoại không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật. Chatbot chỉ nêu tên món bằng ngôn ngữ thường._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ câu trả lời của chatbot ở cả hai lượt đều bằng tiếng Anh, kể cả phần ghi chú dị ứng và câu hỏi xác nhận đặt đơn._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94,000đ (tức 94.000 VND) ở cả báo giá và xác nhận đơn, khớp với tổng 94000 trong trạng thái đơn và kết quả backend._
