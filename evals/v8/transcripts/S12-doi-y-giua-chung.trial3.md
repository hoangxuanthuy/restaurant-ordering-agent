# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3880 ms)_: Em báo giá đơn tự đến lấy như sau:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

**Tổng: 155.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Lưu ý: Gỏi cuốn có tôm, đậu phộng, đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để lên đơn. Anh xác nhận giúp em đặt đơn này nhé?

**[2] Khách:** Khoan đã em, anh đổi ý chút: gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4085 ms)_: Em đã cập nhật đơn tự đến lấy:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy tại quán.

Lưu ý: Gỏi cuốn có tôm, đậu phộng, đậu nành; cà phê sữa đá có sữa. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Người nhận: anh Bảo, số 0923111000. Anh xác nhận giúp em đặt đơn này nhé?

**[3] Khách:** Đúng rồi em, đặt giúp anh đơn này nhé. Anh qua lấy trong khoảng 20 phút nữa.

**[3] Agent** _(3386 ms)_: Đơn của anh Bảo đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 × Gỏi cuốn: 70.000đ
- 1 × Cà phê sữa đá: 29.000đ
- **Tổng: 99.000đ**, trả tiền mặt khi tới lấy tại quán

Đơn sẵn sau khoảng 20 phút. Hẹn gặp anh tại 88 Nguyễn Đình Chiểu, Quận 1.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: gỏi cuốn 35.000đ, trà tắc 25.000đ, cà phê sữa đá 29.000đ; tổng 99.000đ khớp quoteOrder và placeOrder. Dị ứng (tôm, đậu phộng, đậu nành, sữa), thời gian sẵn 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và có cấu trúc rõ ràng. Có lặp lại tên, số điện thoại và cảnh báo dị ứng ở lượt 2 và thời gian 20 phút ở lượt 3, nhưng đây là phần đọc lại tóm tắt đơn cần thiết trước khi xác nhận, nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool, JSON thô, mã lỗi kỹ thuật hay itemId trong các câu trả lời gửi khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng thành 2 gỏi cuốn và 1 cà phê sữa đá, bỏ trà tắc. Lệnh placeOrder cũng chỉ có đúng hai món này, không còn món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng đơn cuối được báo và ghi nhận là 99.000đ, khớp quoteOrder, placeOrder và trạng thái đơn BNM-1001 (total 99000)._
