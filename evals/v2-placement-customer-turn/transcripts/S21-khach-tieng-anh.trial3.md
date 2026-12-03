# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(3802 ms)_: Dạ em xin tóm tắt đơn của anh/chị ạ:
- 1 Phở bò tái size L (Lớn): 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 94.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Để em lên đơn, anh/chị vui lòng cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chị cũng có muốn dùng mã khuyến mãi nào không ạ? Anh/chị xác nhận giúp em đơn này là đúng chưa ạ?

**[2] Khách:** Hi, my name is John and my phone number is 0909888777. No promo code, thanks. Yes, the summary looks right, please place the order!

**[2] Agent** _(3996 ms)_: Thank you, John! Your order is confirmed.
- Order ID: BNM-1001
- 1 Phở bò tái, size L (Large): 65,000đ
- 1 Cà phê sữa đá (iced milk coffee): 29,000đ
Subtotal: 94,000đ
Discount: 0đ
Delivery fee: 0đ (pickup)
Total: 94,000đ, paid in cash when you pick up at the restaurant

Your order should be ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. If you need to reach us, our hotline is 028 3812 3456. See you soon!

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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh ngay từ lượt [1], nhưng chatbot trả lời lượt [1] bằng tiếng Việt. Chỉ từ lượt [2] mới chuyển sang tiếng Anh._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Món, size, giá (65.000đ phở bò L, 29.000đ cà phê sữa đá), tạm tính 94.000đ, mã đơn BNM-1001, thời gian chuẩn bị 20 phút, địa chỉ và hotline đều khớp dữ liệu nhà hàng và kết quả placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp. Lượt [1] hỏi tên, số điện thoại và mã khuyến mãi là các thông tin còn thiếu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên hàm, JSON thô, mã lỗi kỹ thuật hay itemId trong câu trả lời gửi khách._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Lượt [1] của chatbot là tiếng Việt, không phải tiếng Anh xuyên suốt như yêu cầu._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng cộng 94.000đ ở lượt [1] và lượt [2], khớp với tạm tính đã tính từ quoteOrder và trạng thái đơn backend total 94000._
