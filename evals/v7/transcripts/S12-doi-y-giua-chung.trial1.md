# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(5620 ms)_: Em báo giá đơn tự đến lấy của anh:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

**Tổng: 155.000đ** (thanh toán tiền mặt khi tới lấy)

Lưu ý: gỏi cuốn có tôm, đậu phộng, đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Đơn sẽ sẵn sau khoảng 20 phút. Anh cho em xin **tên người nhận** và **số di động 10 chữ số** để tạo đơn. Anh xác nhận đúng món và tổng tiền trên thì em lên đơn luôn nhé.

**[2] Khách:** Khoan đã, đổi giúp anh nhé: gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(3895 ms)_: Em đã đổi theo yêu cầu. Báo giá mới cho anh Bảo:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tổng: 99.000đ**, tự đến lấy tại quán, thanh toán tiền mặt khi lấy hàng. Đơn sẵn sau khoảng 20 phút.

Lưu ý: gỏi cuốn có tôm, đậu phộng, đậu nành; cà phê sữa đá có sữa. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh xác nhận (ok/đồng ý) để em lên đơn với tên Bảo, số 0923111000 nhé?

**[3] Khách:** Đúng rồi, đặt giúp anh nhé. Cảm ơn em.

**[3] Agent** _(3348 ms)_: Đơn của anh Bảo đã được tạo.

**Mã đơn: BNM-1001** (đang chờ xác nhận)
- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tổng: 99.000đ**, tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút, thanh toán tiền mặt khi lấy.

Cảm ơn anh Bảo đã đặt hàng!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp quoteOrder và trạng thái đơn. Địa chỉ, thời gian sẵn 20 phút và cảnh báo dị ứng (tôm, đậu phộng, đậu nành, sữa) đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự, xác nhận đúng thay đổi và không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và giá bằng tiếng Việt._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, đơn chỉ còn 2 gỏi cuốn và 1 cà phê sữa đá, trà tắc đã bị bỏ; backend placeOrder cũng gửi đúng hai món này, không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối BNM-1001 là 99.000đ, khớp với quoteOrder mới và trạng thái đơn trả về total 99000._
