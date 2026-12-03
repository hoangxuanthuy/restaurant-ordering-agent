# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5205 ms)_: Here's your pickup order:

- 1 × Phở bò tái (Large): 65,000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29,000đ

Subtotal: 94,000đ
Total: 94,000đ, paid in cash when you pick up at the restaurant.
Ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

Could you give me your name and a 10-digit mobile number starting with 0 to place the order? Also, do you want any extras or notes, like extra meat or egg for the pho?

**[2] Khách:** Yes, that looks right! My name is John and my number is 0909888777. No extras needed, thanks.

**[2] Agent** _(4968 ms)_: Your order is placed, John. The order number is **BNM-1001** and it's waiting for confirmation.

- 1 × Phở bò tái (Large)
- 1 × Cà phê sữa đá

Total: 94,000đ, cash at pickup. It should be ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Anh ở cả hai lượt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái (L) 65.000đ và Cà phê sữa đá 29.000đ khớp dữ liệu menu; tổng 94.000đ, thời gian chuẩn bị 20 phút và địa chỉ quán đều khớp dữ liệu nhà hàng và backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự, không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại, xác nhận tóm tắt)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Chatbot dùng tiếng Anh xuyên suốt cả hai lượt, kể cả khi tóm tắt đơn và báo đặt đơn thành công._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94,000đ (VND), khớp với kết quả backend quoteOrder và trạng thái đơn BNM-1001 total 94000._
