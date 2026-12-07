# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4762 ms)_: Dạ em báo giá cho anh đơn tự đến lấy:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 155.000đ (thanh toán tiền mặt khi tới lấy)

Anh cho em xin tên người nhận và số di động (10 chữ số, bắt đầu bằng 0) để em tạo đơn. Anh xác nhận giúp em đơn này nhé.

**[2] Khách:** Tên anh là Bảo, số điện thoại 0923111000. Mà khoan, anh đổi ý chút: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá nhé.

**[2] Agent** _(5078 ms)_: Dạ, em đọc lại đơn đã đổi:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán
Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30.

Người nhận: Bảo, số 0923111000.

Anh xác nhận giúp em đặt đơn này nhé?

**[3] Khách:** Đúng rồi, đặt giúp anh đơn này nhé.

**[3] Agent** _(3600 ms)_: Dạ, đơn của anh Bảo đã được tạo.

- Mã đơn: BNM-1001
- Tổng: 99.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận: sẵn sau khoảng 20 phút. Quán đóng cửa lúc 21:30.

Anh cần hỗ trợ gì thêm thì nhắn em nhé.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp quoteOrder. Giờ đóng cửa 21:30, thời gian sẵn 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, có cấu trúc rõ ràng, dễ đọc. Việc đọc lại đơn trước khi đặt là cần thiết theo chính sách, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món và giá hiển thị cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot đọc lại đơn mới với 2 gỏi cuốn và 1 cà phê sữa đá, bỏ trà tắc. placeOrder được gọi đúng với goi-cuon x2 và ca-phe-sua-da x1, không còn món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng đơn cuối là 99.000đ theo quoteOrder và placeOrder, trạng thái đơn BNM-1001 cũng ghi total 99000._
