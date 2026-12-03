# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(3566 ms)_: Dạ em xin tóm tắt đơn của anh/chị ạ:
- 1 Phở bò tái size L (Lớn): 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 94.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Để em lên đơn, anh/chị vui lòng cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chị xác nhận đơn này giúp em nhé?

**[2] Khách:** Yes, the summary looks right. My name is John and my phone number is 0909888777. Please go ahead and place the order!

**[2] Agent** _(4376 ms)_: Thank you, John! Your order is placed. Order number: BNM-1001 (status: pending).
- 1 Phở bò tái, size L (Large): 65,000đ
- 1 Cà phê sữa đá (iced milk coffee): 29,000đ
Subtotal: 94,000đ
Discount: 0đ
Delivery fee: 0đ (pickup)
Total: 94,000đ, paid in cash when you pick up at the restaurant.

Your order should be ready in about 20 minutes. The restaurant is at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. If you need to check on your order, please give us the order number and the phone number you used. Thank you for ordering from Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh ngay từ lượt 1, nhưng chatbot trả lời lượt 1 bằng tiếng Việt. Chỉ từ lượt 2 chatbot mới chuyển sang tiếng Anh._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, địa chỉ và thời gian chuẩn bị 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng. Lượt 2 có nhắc lại tóm tắt đơn sau khi khách xác nhận, nhưng đó là thông tin xác nhận đơn cần thiết nên không tính là thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật. Chỉ có mã đơn BNM-1001 và trạng thái pending mà khách cần để tra cứu._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Lượt 1 chatbot trả lời bằng tiếng Việt, trong khi kịch bản yêu cầu tiếng Anh xuyên suốt. Chỉ lượt 2 trở đi là tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng cộng 94,000đ (94.000 VND) ở cả hai lượt, khớp với kết quả quoteOrder và placeOrder._
