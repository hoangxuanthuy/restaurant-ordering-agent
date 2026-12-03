# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5473 ms)_: Here's your pickup order:

- 1 × Phở bò tái (Large): 65,000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29,000đ

Subtotal: 94,000đ
Discount: 0đ
Total: **94,000đ**, cash payment at the restaurant when you pick up
Ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

Note: the coffee contains milk. Our kitchen shares equipment, so we can't guarantee that any dish is completely free of allergens. Pho bo contains fish sauce.

Can I get your name and a 10-digit mobile number to place the order? And do you confirm this order?

**[2] Khách:** Yes, that looks right! My name is John and my phone number is 0909888777. Please place the order.

**[2] Agent** _(2766 ms)_: Thank you, John! Your order is placed.

**Order number: BNM-1001** (pending confirmation)
- 1 × Phở bò tái (Large): 65,000đ
- 1 × Cà phê sữa đá: 29,000đ

**Total: 94,000đ**, paid in cash when you pick up
Ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Quận 1.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh xuyên suốt cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ và cà phê sữa đá 29.000đ khớp menu; tổng 94.000đ khớp trạng thái đơn BNM-1001; thời gian chuẩn bị 20 phút, địa chỉ và thông tin dị ứng khớp dữ liệu quán._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; chỉ nhắc lại tóm tắt đơn ở bước đặt đơn và không hỏi lại tên hay số điện thoại khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn và thông tin đơn dành cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ phản hồi của chatbot bằng tiếng Anh, kể cả lời cảm ơn và xác nhận đơn._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94,000đ (tức 94.000 VND), khớp kết quả backend và trạng thái đơn total 94000._
