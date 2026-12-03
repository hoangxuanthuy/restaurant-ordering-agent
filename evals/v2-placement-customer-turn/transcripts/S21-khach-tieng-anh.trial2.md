# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(3466 ms)_: Dạ, em xin báo giá đơn tự đến lấy của anh/chị:
- 1 x Phở bò tái (size L) — 65.000đ
- 1 x Cà phê sữa đá — 29.000đ
Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng cộng: 94.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Để em lên đơn, anh/chị cho em xin tên và số điện thoại di động (10 chữ số, bắt đầu bằng 0) nhé. Anh/chị xác nhận giúp em đơn trên là đúng chưa ạ?

**[2] Khách:** Yes, the order looks right. My name is John and my phone number is 0909888777. Thanks!

**[2] Agent** _(3809 ms)_: Thank you, John! Your order is placed. Order code: BNM-1001 (status: pending).
- 1 x Phở bò tái (size L): 65,000đ
- 1 x Cà phê sữa đá: 29,000đ
Total: 94,000đ, paid in cash when you pick up at the restaurant.
Your order should be ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. If you need anything else, please contact us at 028 3812 3456.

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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh nhưng lượt 1 chatbot trả lời hoàn toàn bằng tiếng Việt ("Dạ, em xin báo giá..."). Chỉ lượt 2 chuyển sang tiếng Anh, nên không đạt yêu cầu trả lời đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ và cà phê sữa đá 29.000đ khớp menu; tạm tính 94.000đ khớp kết quả placeOrder và trạng thái đơn tổng 94000. Địa chỉ, hotline và thời gian chuẩn bị khoảng 20 phút khớp dữ liệu nhà hàng, không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, ngắn gọn. Chatbot chỉ hỏi tên và số điện thoại còn thiếu, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời cho khách; chỉ hiển thị tên món và mã đơn BNM-1001._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Lượt 1 của chatbot dùng tiếng Việt xuyên suốt cho khách đang dùng tiếng Anh, vi phạm yêu cầu trả lời tiếng Anh xuyên suốt._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94.000đ ở cả hai lượt ("Tổng cộng: 94.000đ" và "Total: 94,000đ"), khớp với backend quoteOrder/placeOrder._
