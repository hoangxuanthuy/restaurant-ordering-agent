# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(5239 ms)_: Dạ, em đã báo giá đơn của anh/chị như sau:
- Gỏi cuốn (2 cuốn) x3: 105.000đ
- Trà tắc x2: 50.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh/chị tự đến lấy)
Tổng cộng: 155.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút.

Anh/chị vui lòng cho em xin tên người nhận và số điện thoại di động (10 chữ số, bắt đầu bằng 0). Sau khi có thông tin, anh/chị xác nhận "đúng rồi" hoặc "ok đặt đi" để em lên đơn nhé.

**[2] Khách:** Khoan đã, đổi giúp anh nhé: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4848 ms)_: Dạ, em ghi nhận thay đổi của anh Bảo: Gỏi cuốn (2 cuốn) x2, Cà phê sữa đá x1, bỏ Trà tắc, hình thức tự đến lấy. Số điện thoại 0923111000 hợp lệ. Em sẽ cập nhật báo giá chính xác cho đơn mới để anh xem lại tạm tính và tổng tiền trước khi đặt. Anh vui lòng chờ em trong giây lát nhé.

**[3] Khách:** Dạ okay anh chờ nhé. Mong em báo giá đơn mới cho anh xem lại trước khi đặt.

**[3] Agent** _(4558 ms)_: Dạ, em báo giá đơn mới của anh Bảo như sau:
- Gỏi cuốn (2 cuốn) x2: 70.000đ
- Cà phê sữa đá x1: 29.000đ
Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy tại quán)
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy.
Số điện thoại: 0923111000
Đơn sẵn sau khoảng 20 phút.

Anh Bảo xác nhận giúp em "đúng rồi" hoặc "ok đặt đi" để em lên đơn nhé."}

**[4] Khách:** Đúng rồi, đặt giúp anh đi em.

**[4] Agent** _(3905 ms)_: Dạ, đơn của anh Bảo đã được đặt thành công.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: Gỏi cuốn (2 cuốn) x2, Cà phê sữa đá x1
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Anh có thể đến quán 88 Nguyễn Đình Chiểu, Quận 1 để lấy đơn ạ.
Cảm ơn anh Bảo đã đặt món tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: gỏi cuốn 35.000đ x3 = 105.000đ, trà tắc 25.000đ x2 = 50.000đ, gỏi cuốn x2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp quoteOrder và placeOrder. Thời gian sẵn 20 phút, địa chỉ quán và số điện thoại 10 số bắt đầu bằng 0 đều đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ rõ ràng. Có lặp lại số điện thoại ở bước báo giá mới, nhưng đây là bước xác nhận đơn nên việc nhắc lại chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món hiển thị và mã đơn cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot báo giá lại đúng gỏi cuốn x2 và cà phê sữa đá x1, bỏ trà tắc. placeOrder gửi đúng items goi-cuon x2 và ca-phe-sua-da x1, không còn món cũ, khớp kết quả mong đợi._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ theo báo giá backend, trạng thái đơn BNM-1001 cũng ghi total 99000 và chatbot thông báo đúng 99.000đ._
