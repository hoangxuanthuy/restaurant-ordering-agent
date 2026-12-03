# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4473 ms)_: Dạ, em báo giá đơn của anh như sau ạ:
- Gỏi cuốn (2 cuốn) x 3: 105.000đ
- Trà tắc x 2: 50.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng: 155.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em đơn này đúng chưa ạ?

**[2] Khách:** Ơ khoan, anh đổi chút nha em. Gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số anh 0923111000.

**[2] Agent** _(6714 ms)_: Dạ, em cập nhật đơn của anh Bảo như sau ạ:
- Gỏi cuốn (2 cuốn) x 2: 70.000đ
- Cà phê sữa đá x 1: 29.000đ
Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Em đã ghi nhận tên Bảo và số 0923111000. Anh xác nhận giúp em đơn này đúng chưa ạ? Nếu đúng, anh nói "đúng rồi" hoặc "ok đặt đi" để em lên đơn nhé.

**[3] Khách:** Dạ đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[3] Agent** _(3954 ms)_: Dạ, đơn của anh Bảo đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Gỏi cuốn (2 cuốn) x 2: 70.000đ
- Cà phê sữa đá x 1: 29.000đ
Tổng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Anh giữ mã BNM-1001 và số điện thoại đặt đơn để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn anh Bảo, hẹn gặp anh tại 88 Nguyễn Đình Chiểu ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: gỏi cuốn 35.000đ x2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp quoteOrder. Thời gian chuẩn bị 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đúng với dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, các bước xác nhận rõ ràng; phần đọc lại đơn là cần thiết để khách xác nhận trước khi đặt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và số tiền cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng: gỏi cuốn còn 2, bỏ trà tắc, thêm cà phê sữa đá. placeOrder chỉ chứa goi-cuon x2 và ca-phe-sua-da x1, không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp kết quả quoteOrder, placeOrder và trạng thái đơn BNM-1001 (total 99000)._
