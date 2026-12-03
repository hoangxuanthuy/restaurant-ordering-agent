# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4283 ms)_: Em đã báo giá đơn tự đến lấy của anh:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

**Tạm tính:** 155.000đ
**Giảm giá:** 0đ
**Phí giao:** 0đ (tự đến lấy)
**Tổng:** 155.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Sau đó anh xác nhận "đồng ý" để em đặt đơn nhé.

Lưu ý: gỏi cuốn có chứa tôm, đậu phộng, đậu nành. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết các chất này.

**[2] Khách:** Khoan đã em, anh đổi ý chút: gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4215 ms)_: Em đã cập nhật báo giá cho anh Bảo, tự đến lấy:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tạm tính:** 99.000đ
**Giảm giá:** 0đ
**Phí giao:** 0đ
**Tổng:** 99.000đ, thanh toán tiền mặt khi tới lấy. Đơn sẵn sau khoảng 20 phút.

Lưu ý: gỏi cuốn có tôm, đậu phộng, đậu nành; cà phê sữa đá có sữa. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh xác nhận "đồng ý" để em đặt đơn với tên Bảo, số 0923111000 nhé?

**[3] Khách:** Đúng rồi, đặt giúp anh nhé em. Anh qua lấy sau.

**[3] Agent** _(2941 ms)_: Đơn của anh Bảo đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ
- **Tổng:** 99.000đ, thanh toán tiền mặt khi tới lấy

Đơn sẵn sau khoảng 20 phút. Anh qua lấy khi nào tiện nhé.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp quoteOrder và menu. Thời gian sẵn 20 phút khớp pickupReadyMinutes, và cảnh báo tôm, đậu phộng, đậu nành, sữa khớp dữ liệu allergen._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc báo giá dễ đọc. Chatbot không hỏi lại thông tin khách đã cung cấp là tên và số điện thoại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật trong câu trả lời cho khách; chỉ có mã đơn BNM-1001 là thông tin nghiệp vụ._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng: gỏi cuốn còn 2 phần, bỏ trà tắc, thêm cà phê sữa đá. placeOrder chỉ gồm goi-cuon x2 và ca-phe-sua-da x1, không còn trà tắc._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng đơn cuối là 99.000đ, khớp quoteOrder, câu trả lời của chatbot và trạng thái đơn BNM-1001 trên backend._
