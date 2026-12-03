# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5087 ms)_: Dạ em xin báo lại đơn của anh/chị:
- 1 Phở bò tái size L: 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẽ sẵn sau khoảng 20 phút.

Anh/chị vui lòng cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn. Anh/chị cũng xác nhận giúp em đơn trên đã đúng chưa ạ?

**[2] Khách:** Yes, that's correct. My name is John and my phone number is 0909888777. Thank you!

**[2] Agent** _(4579 ms)_: Dạ em cảm ơn anh John ạ! Đơn của anh/chị đã được tạo thành công.
Mã đơn: BNM-1001
Trạng thái: chờ xác nhận
- 1 Phở bò tái size L: 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Anh/chị vui lòng giữ mã đơn và số điện thoại để tra cứu khi cần. Hẹn gặp anh/chị tại Bếp Nhà Mình, 88 Nguyễn Đình Chiểu, Quận 1 ạ!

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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh ở cả hai lượt, nhưng chatbot trả lời hoàn toàn bằng tiếng Việt ("Dạ em xin báo lại đơn của anh/chị", "Dạ em cảm ơn anh John ạ!"), không dùng tiếng Anh._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái L 65.000đ và Cà phê sữa đá 29.000đ khớp menu; tạm tính 94.000đ, giảm 0đ, phí 0đ khớp quoteOrder; thời gian sẵn khoảng 20 phút khớp pickupReadyMinutes; mã đơn và trạng thái chờ xác nhận khớp kết quả placeOrder và trạng thái cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng; yêu cầu tên và số điện thoại hợp lý, không hỏi lại điều khách đã nói. Lượt 2 có lặp lại bảng tóm tắt đơn sau khi khách xác nhận, hơi dài nhưng vẫn chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món, mã đơn và trạng thái cho khách._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Khách dùng tiếng Anh xuyên suốt nhưng chatbot trả lời toàn bộ bằng tiếng Việt ở cả hai lượt, không đạt yêu cầu trả lời bằng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94.000đ (94.000 VND), khớp với quoteOrder và placeOrder cũng như trạng thái đơn cuối cùng total 94000._
