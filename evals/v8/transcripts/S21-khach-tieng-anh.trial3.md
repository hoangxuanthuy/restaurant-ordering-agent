# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4666 ms)_: Here's your pickup order:

- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29,000đ

Subtotal: 94,000đ
Discount: 0đ
Total: 94,000đ, cash payment at pickup
Ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

Before I place it, I need:
1. Your name
2. Your 10-digit mobile number (starts with 0)

Also, the phở bò tái contains fish sauce (nước mắm), and the iced coffee contains milk. Our kitchen shares equipment, so we can't guarantee that any dish is free of allergen traces.

Would you like me to place this order? Please confirm (yes) along with your name and phone number.

**[2] Khách:** Yes, please place the order. My name is John and my phone number is 0909888777.

**[2] Agent** _(2440 ms)_: Your order is placed, John.

- Order number: BNM-1001 (waiting for confirmation)
- 1 × Phở bò tái (large): 65,000đ
- 1 × Cà phê sữa đá: 29,000đ
- Total: 94,000đ, cash payment at pickup
- Ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và cả hai lượt chatbot đều trả lời hoàn toàn bằng tiếng Anh._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ và cà phê sữa đá 29.000đ khớp menu; tạm tính 94.000đ khớp quoteOrder; cảnh báo dị ứng (cá/nước mắm, sữa) khớp dữ liệu allergens; địa chỉ và thời gian chuẩn bị 20 phút đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; chỉ hỏi tên và số điện thoại là thông tin còn thiếu, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại của chatbot (cả hai lượt) đều bằng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94,000đ (94.000 VND), khớp với tổng tính toán của backend và trạng thái đơn cuối cùng._
