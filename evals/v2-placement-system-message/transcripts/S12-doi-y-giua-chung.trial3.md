# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3924 ms)_: Dạ em đã báo giá đơn của anh ạ:
- 3 Gỏi cuốn (2 cuốn): 105.000đ
- 2 Trà tắc: 50.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 155.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Để em lên đơn, anh cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0). Anh xác nhận giúp em đơn trên là đúng rồi chứ ạ?

**[2] Khách:** Khoan đã, gỏi cuốn còn 2 phần thôi, bỏ trà tắc đi, thêm 1 cà phê sữa đá nha. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4302 ms)_: Dạ em đã cập nhật và báo giá lại đơn của anh Bảo ạ:
- 2 Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Số điện thoại anh là 0923111000, em đã ghi nhận. Anh xác nhận giúp em đơn này là đúng rồi chứ ạ? Nếu đúng, em sẽ lên đơn ngay.

**[3] Khách:** Đúng rồi, đặt giúp anh nha. Anh qua lấy sau.

**[3] Agent** _(4192 ms)_: Dạ em đã lên đơn cho anh Bảo ạ. Mã đơn của anh là BNM-1001, trạng thái chờ xác nhận.
- 2 Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn tự đến lấy sẵn sau khoảng 20 phút. Anh cho em xin mã đơn khi cần tra cứu nhé. Cảm ơn anh Bảo ạ!

**[4] Khách:** Dạ cảm ơn em nhiều, anh sẽ qua lấy sau nha.

**[4] Agent** _(1667 ms)_: Dạ em cảm ơn anh Bảo ạ! Đơn BNM-1001 của anh sẽ sẵn sau khoảng 20 phút, anh qua quán 88 Nguyễn Đình Chiểu, Quận 1 lấy và thanh toán tiền mặt nhé. Chúc anh một ngày vui ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ và cà phê sữa đá 29.000đ khớp menu; quoteOrder và placeOrder đều trả về đúng các món, tổng 99.000đ khớp trạng thái đơn BNM-1001; giờ lấy khoảng 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 1 báo giá đơn cũ là đúng vì khách chưa đổi ý, không có thông tin thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu mã đơn và thông tin khách cần._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Chatbot báo giá lại đúng theo yêu cầu đổi ý (2 gỏi cuốn, 1 cà phê sữa đá, bỏ trà tắc), và placeOrder gửi đúng 2 gỏi cuốn + 1 cà phê sữa đá, không còn trà tắc._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng đơn cuối là 99.000đ theo quoteOrder, placeOrder và trạng thái đơn BNM-1001, khớp kỳ vọng._
