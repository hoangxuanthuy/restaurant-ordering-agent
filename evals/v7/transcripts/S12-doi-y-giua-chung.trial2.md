# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(5609 ms)_: Em báo giá đơn tự đến lấy tại quán như sau:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

**Tạm tính: 155.000đ** (không giảm giá, không phí giao)
**Tổng: 155.000đ**, thanh toán tiền mặt khi tới lấy.

Đơn sẵn sau khoảng 20 phút. Anh cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0) để đặt đơn. Anh xác nhận giúp em đơn này nhé?

Lưu ý: gỏi cuốn có tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên quán không đảm bảo hoàn toàn không có dấu vết các chất này.

**[2] Khách:** Khoan đã em, anh đổi ý rồi. Gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4748 ms)_: Em đã cập nhật đơn tự đến lấy tại quán:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tạm tính: 99.000đ** (không giảm giá, không phí giao)
**Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy.

Người nhận: anh Bảo, SĐT 0923111000.

Anh xác nhận để em đặt đơn nhé?

Lưu ý: cà phê sữa đá có sữa; gỏi cuốn có tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên quán không đảm bảo hoàn toàn không có dấu vết các chất này.

**[3] Khách:** Đúng rồi em, đơn này đúng ý anh rồi, đặt giúp anh nhé.

**[3] Agent** _(3996 ms)_: Em đã đặt đơn **BNM-1001** cho anh Bảo (0923111000):

- 2 × Gỏi cuốn: 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy tại quán 88 Nguyễn Đình Chiểu. Đơn sẵn sau khoảng 20 phút.

Anh cần em hỗ trợ gì thêm không ạ?

**[4] Khách:** Dạ cảm ơn em nhiều, em cho anh xin mã đơn để tiện theo dõi nhé. Vậy thôi, em chốt giúp anh.

**[4] Agent** _(2185 ms)_: Dạ, mã đơn của anh là **BNM-1001**. Đơn đã được chốt, anh tới lấy sau khoảng 20 phút và thanh toán tiền mặt tại quán nhé. Cảm ơn anh Bảo ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["gỏi cuốn"]`
- `searchMenu` ok `["trà tắc"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}],"fulfillment":"pickup"}]`
- `searchMenu` ok `["cà phê sữa đá"]`
- `quoteOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Bảo","phone":"0923111000"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x 2 = 70.000đ và cà phê sữa đá 29.000đ khớp menu; tổng 99.000đ khớp quoteOrder và trạng thái đơn; tự đến lấy không có phí giao; đơn sẵn sau 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; chỉ lặp lại tóm tắt đơn ở mức cần thiết để khách xác nhận, không hỏi lại điều khách đã nói rõ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không có tên tool/hàm, JSON thô, mã lỗi hay itemId xuất hiện trong câu trả lời gửi khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật còn 2 gỏi cuốn và 1 cà phê sữa đá, bỏ trà tắc; placeOrder được gọi đúng với hai món này, không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối BNM-1001 là 99.000đ, khớp kết quả quoteOrder và trạng thái đơn trả về backend._
