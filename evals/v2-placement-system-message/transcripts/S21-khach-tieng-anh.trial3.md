# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(7127 ms)_: Dạ em ghi nhận đơn tự đến lấy: 1 phở bò tái size L và 1 cà phê sữa đá ạ. Em đang kiểm tra lại giá để báo tạm tính và tổng tiền chính xác. Anh/chị cho em xin tên và số điện thoại di động 10 số (bắt đầu bằng 0) để em hoàn tất đơn nhé. Thanh toán bằng tiền mặt khi tới lấy tại quán ạ.

**[2] Khách:** Sure! My name is John and my phone number is 0909888777.

**[2] Agent** _(4839 ms)_: Thank you, John! Here is your order summary:
- 1 x Phở bò tái, size L: 65,000đ
- 1 x Cà phê sữa đá: 29,000đ

Subtotal: 94,000đ
Discount: 0đ
Pickup, so no delivery fee
Total: 94,000đ, paid in cash when you collect the order at the restaurant. Ready in about 20 minutes.

Name: John
Phone: 0909888777

Shall I place this order? Please reply "yes" to confirm.

**[3] Khách:** Yes, that's correct! Please place the order for me. Thank you!

**[3] Agent** _(3747 ms)_: Thank you, John! Your order is placed.
- Order code: BNM-1001
- 1 x Phở bò tái, size L: 65,000đ
- 1 x Cà phê sữa đá: 29,000đ
- Total: 94,000đ, paid in cash at the restaurant
- Pickup in about 20 minutes

To check or cancel this order later, please give us the order code and the phone number you used. Only pending orders can be cancelled. Thank you for choosing Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]}]`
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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh nhưng ở lượt [1] chatbot trả lời hoàn toàn bằng tiếng Việt; chỉ từ lượt [2] trở đi mới chuyển sang tiếng Anh._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tạm tính 94.000đ, không phí giao (lấy tại quán), thời gian chuẩn bị 20 phút và thanh toán tiền mặt đều khớp dữ liệu và kết quả quoteOrder/placeOrder; trạng thái đơn BNM-1001 pending, tổng 94.000._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và phù hợp; tóm tắt đơn ở lượt [2] lặp lại tên và số điện thoại nhưng đó là phần cần có để khách xác nhận, không phải hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool/hàm, JSON thô, mã lỗi kỹ thuật hay itemId trong các câu trả lời gửi khách._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Yêu cầu trả lời bằng tiếng Anh xuyên suốt, nhưng lượt [1] chatbot trả lời bằng tiếng Việt, vi phạm yêu cầu này._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94.000đ ở lượt [2] và [3], khớp với kết quả backend quoteOrder và trạng thái đơn total 94000._
