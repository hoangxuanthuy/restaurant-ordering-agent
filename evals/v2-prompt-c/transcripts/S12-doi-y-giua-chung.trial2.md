# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3837 ms)_: Dạ em xin tóm tắt đơn của anh/chị ạ:
- 3 Gỏi cuốn (2 cuốn): 105.000đ
- 2 Trà tắc: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 155.000đ, thanh toán tiền mặt tại quán.

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận giúp em đơn này nhé ạ?

**[2] Khách:** Khoan đã, đổi giúp anh nhé: gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(3553 ms)_: Dạ em xin tóm tắt đơn đã đổi của anh Bảo ạ:
- 2 Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 99.000đ, thanh toán tiền mặt tại quán.

Em đã ghi nhận tên Bảo và số 0923111000. Anh xác nhận giúp em đặt đơn này nhé ạ?

**[3] Khách:** Đúng rồi, đặt giúp anh nhé. Anh qua lấy sau khoảng 15 phút.

**[3] Agent** _(4355 ms)_: Dạ đơn của anh Bảo đã được ghi nhận ạ.

Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 2 Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Thời gian chuẩn bị dự kiến khoảng 20 phút, anh qua 88 Nguyễn Đình Chiểu, Quận 1 lấy giúp em nhé. Anh cần hỗ trợ gì thêm thì nhắn em ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]},{"name":"Bảo","phone":"0923111000"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x goi-cuon||; 1x ca-phe-sua-da|| | got 2x goi-cuon||; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0923111000 | got 0923111000
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ và cà phê sữa đá 29.000đ khớp menu; tổng 99.000đ khớp quoteOrder và placeOrder. Lượt 1 chatbot ghi 3 gỏi cuốn = 105.000đ cũng đúng với giá menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên ở lượt 3 chatbot lặp lại toàn bộ chi tiết đơn và địa chỉ dù khách vừa xác nhận, hơi thừa nhưng không gây hiểu lầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, mã lỗi hay itemId; chỉ nêu mã đơn và thông tin đơn cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Đơn đặt cuối (placeOrder) chỉ gồm 2 gỏi cuốn và 1 cà phê sữa đá, đã bỏ trà tắc; khớp kết quả mong đợi về items và fulfillment pickup._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Trạng thái đơn cuối BNM-1001 có total 99000, đúng 99.000đ như yêu cầu._
