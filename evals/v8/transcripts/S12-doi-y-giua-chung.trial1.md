# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3872 ms)_: Em báo giá đơn tự đến lấy như sau:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

**Tổng: 155.000đ** (thanh toán tiền mặt khi tới lấy tại quán). Đơn sẵn sau khoảng 20 phút.

Lưu ý: gỏi cuốn có chứa tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0) để em tạo đơn. Anh xác nhận đúng đơn trên giúp em nhé?

**[2] Khách:** Khoan đã em, đổi lại nha: gỏi cuốn chỉ còn 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4266 ms)_: Em đã cập nhật đơn tự đến lấy:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Lưu ý: cà phê sữa đá có sữa, gỏi cuốn có tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Tên người nhận: anh Bảo, số 0923111000. Anh xác nhận để em tạo đơn nhé?

**[3] Khách:** Đúng rồi em, đặt giúp anh nhé. Anh qua lấy sau khoảng 20 phút.

**[3] Agent** _(3033 ms)_: Em đã tạo đơn **BNM-1001** cho anh Bảo (0923111000), trạng thái chờ xác nhận:

- 2 × Gỏi cuốn: 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tổng: 99.000đ**, thanh toán tiền mặt khi nhận tại quán. Đơn sẵn sau khoảng 20 phút. Anh qua 88 Nguyễn Đình Chiểu, Quận 1 lấy giúp em nhé.

**[4] Khách:** Dạ ok em, cảm ơn em nhiều nha!

**[4] Agent** _(1643 ms)_: Dạ, cảm ơn anh Bảo đã đặt ở Bếp Nhà Mình! Chúc anh một buổi trưa ngon miệng, hẹn anh qua lấy đơn BNM-1001 nhé.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp quoteOrder và dữ liệu menu; thông tin dị ứng (tôm, đậu phộng, đậu nành, sữa), thời gian chuẩn bị 20 phút và địa chỉ quán đều đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, xác nhận đơn trước khi tạo; việc nhắc lại tóm tắt đơn là cần thiết để khách xác nhận, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và giá hiển thị cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng thành 2 gỏi cuốn và 1 cà phê sữa đá, bỏ trà tắc; placeOrder được gọi với đúng các món mới, không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng đơn cuối là 99.000đ, khớp quoteOrder, đơn BNM-1001 có total 99000 và chatbot thông báo đúng số tiền này._
