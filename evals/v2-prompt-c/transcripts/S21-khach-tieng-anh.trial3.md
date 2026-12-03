# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(3631 ms)_: Dạ, em xin tóm tắt đơn của anh/chị:
- 1 Phở bò tái size L: 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn. Anh/chị xác nhận giúp em đơn này đúng chưa ạ?

**[2] Khách:** Yes, the order looks right. My name is John and my phone number is 0909888777. Thanks!

**[2] Agent** _(3886 ms)_: Dạ, đơn của anh John đã được đặt thành công ạ.
Mã đơn: BNM-1001
- 1 Phở bò tái size L: 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Quán ở 88 Nguyễn Đình Chiểu, Quận 1. Cảm ơn anh John, hẹn gặp anh tại quán ạ!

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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh từ đầu đến cuối, nhưng chatbot trả lời hoàn toàn bằng tiếng Việt, kể cả khi xác nhận đơn và báo đặt thành công._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái size L 65.000đ, Cà phê sữa đá 29.000đ, tổng 94.000đ, phương thức tiền mặt khi tới lấy và thời gian khoảng 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và rõ ràng, không hỏi lại thông tin khách đã cung cấp; phần lặp lại danh sách món trong bước đặt thành công hơi dài nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Hội thoại không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ có mã đơn BNM-1001 và thông tin khách cần biết._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Chatbot trả lời bằng tiếng Việt xuyên suốt trong khi khách dùng tiếng Anh, không đạt yêu cầu trả lời tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng cộng 94.000đ ở cả bước tóm tắt và sau khi đặt đơn, khớp với quoteOrder và trạng thái đơn BNM-1001 (total 94000)._
