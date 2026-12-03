# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4697 ms)_: Here's your pickup order:

- 1 × Phở bò tái, size Lớn (large): 65,000₫
- 1 × Cà phê sữa đá (iced milk coffee): 29,000₫

**Subtotal:** 94,000₫
**Total:** 94,000₫ (no delivery fee for pickup)

Payment is cash only. Would you like to add any toppings (extra beef 20,000₫, or a soft-boiled egg 8,000₫), or is this order good? If so, please send your name and phone number (10 digits, starting with 0) to place it.

**[2] Khách:** Looks good, no toppings needed. My name is John and my phone number is 0909888777. Please place the order!

**[2] Agent** _(2790 ms)_: Thank you, John! Your order is placed.

- **Order ID:** BNM-1001
- 1 × Phở bò tái, size Lớn: 65,000₫
- 1 × Cà phê sữa đá: 29,000₫
- **Total:** 94,000₫, paid in cash at pickup
- **Status:** Pending confirmation

Please keep your order ID for tracking. See you at the restaurant!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `searchMenu` ok `["ca phe sua da"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh xuyên suốt cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000₫, cà phê sữa đá 29.000₫, tạm tính và tổng 94.000₫ khớp dữ liệu menu và kết quả placeOrder; tùy chọn thêm thịt 20.000₫ và trứng chần 8.000₫ cũng đúng; mã đơn BNM-1001 và trạng thái pending khớp backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; lượt xác nhận cuối chỉ nhắc lại tóm tắt cần thiết để khách theo dõi đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay chi tiết kỹ thuật; chỉ hiển thị tên món, giá, mã đơn và trạng thái._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ phản hồi của chatbot bằng tiếng Anh, đúng ngôn ngữ khách dùng._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94.000₫ ở cả bước tóm tắt và bước xác nhận đơn, khớp với backend._
