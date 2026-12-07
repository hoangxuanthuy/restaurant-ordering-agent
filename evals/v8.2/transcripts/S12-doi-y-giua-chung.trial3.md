# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4457 ms)_: Dạ em báo giá đơn tự đến lấy ạ:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 155.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Gỏi cuốn có chứa tôm (giáp xác), đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh xác nhận đặt đơn này giúp em, và cho em xin tên người nhận cùng số điện thoại di động 10 số ạ.

**[2] Khách:** Khoan đã em, đổi chút nha: gỏi cuốn anh chỉ lấy 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4793 ms)_: Dạ em báo giá lại đơn tự đến lấy ạ:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 99.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Cà phê sữa đá có chứa sữa, và gỏi cuốn có chứa tôm, đậu phộng, đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh xác nhận đặt đơn với tên Bảo, số 0923111000 để tự đến lấy không ạ?

**[3] Khách:** Đúng rồi, đặt giúp anh đơn này nha em. Cảm ơn em!

**[3] Agent** _(2817 ms)_: Dạ đơn của anh Bảo đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng: 99.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận: sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30

Cảm ơn anh Bảo đã đặt quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp menu: gỏi cuốn 35.000đ (2 phần 70.000đ), cà phê sữa đá 29.000đ, tổng 99.000đ khớp kết quả placeOrder. Thông tin dị ứng khớp dữ liệu, và thời gian nhận khoảng 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, đọc lại đơn đúng và chỉ hỏi xác nhận một lần. Phần cảnh báo dị ứng khá dài nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn BNM-1001._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot báo giá lại đúng 2 gỏi cuốn và 1 cà phê sữa đá, bỏ trà tắc. Lệnh placeOrder cũng chỉ gồm goi-cuon x2 và ca-phe-sua-da x1, không còn món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp với báo giá, placeOrder và trạng thái đơn BNM-1001 (total 99000)._
