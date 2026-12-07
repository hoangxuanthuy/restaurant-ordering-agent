# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4978 ms)_: Dạ em báo giá đơn tự đến lấy ạ:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 155.000đ (tiền mặt khi tới lấy tại quán)

Gỏi cuốn có chứa tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh cho em xin tên người nhận và số điện thoại di động 10 số để đặt đơn. Anh xác nhận đúng các món và tổng tiền trên thì em đặt luôn ạ.

**[2] Khách:** Ủa khoan đã, gỏi cuốn đổi lại còn 2 phần thôi nha, bỏ trà tắc luôn, thêm 1 cà phê sữa đá. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4717 ms)_: Dạ em báo giá lại đơn tự đến lấy ạ:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 99.000đ (tiền mặt khi tới lấy tại quán)

Lưu ý: cà phê sữa đá có sữa, gỏi cuốn có tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh Bảo xác nhận đặt đơn này với số 0923111000 thì em đặt luôn ạ.

**[3] Khách:** Đúng rồi, đặt giúp anh đi. Anh qua lấy sau nha.

**[3] Agent** _(3232 ms)_: Dạ đơn của anh Bảo đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng: 99.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian: sẵn sau khoảng 20 phút. Quán đóng cửa lúc 21:30.

Anh đến quán 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 lấy đơn ạ.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp với quoteOrder và trạng thái đơn; cảnh báo tôm, đậu phộng, đậu nành và sữa khớp dữ liệu món; giờ đóng cửa 21:30, thời gian sẵn 20 phút và địa chỉ quán khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, báo giá lại đơn sau khi khách đổi ý và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món, giá và mã đơn._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, đơn đặt (placeOrder) chỉ gồm 2 gỏi cuốn và 1 cà phê sữa đá, đã bỏ trà tắc và không giữ món cũ 3 gỏi cuốn._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp với quoteOrder và trạng thái đơn BNM-1001 (total 99000)._
