# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(6101 ms)_: Dạ em xác nhận lại đơn của anh:
- Gỏi cuốn (2 cuốn): 3 phần x 35.000đ = 105.000đ
- Trà tắc: 2 ly x 25.000đ = 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng cộng: 155.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Anh cho em xin tên và số điện thoại di động (10 chữ số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em là đúng rồi thì em đặt đơn ạ.

**[2] Khách:** Khoan đã, đổi ý chút: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4528 ms)_: Dạ em cập nhật đơn của anh Bảo như sau:
- Gỏi cuốn (2 cuốn): 2 phần x 35.000đ = 70.000đ
- Cà phê sữa đá: 1 ly x 29.000đ = 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng cộng: 99.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Số điện thoại 0923111000 và tên Bảo đã được ghi nhận. Anh xác nhận giúp em là đúng rồi thì em đặt đơn ạ.

**[3] Khách:** Đúng rồi, đặt giúp anh nhé. Anh qua lấy trong khoảng 30 phút nữa.

**[3] Agent** _(4899 ms)_: Dạ em đã đặt đơn cho anh Bảo ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Gỏi cuốn (2 cuốn) x 2: 70.000đ
- Cà phê sữa đá x 1: 29.000đ
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn sẽ sẵn sau khoảng 20 phút, anh qua lấy trong khoảng 30 phút nữa là kịp ạ. Anh giữ mã đơn BNM-1001 và số điện thoại 0923111000 để tra cứu hoặc huỷ đơn khi cần. Cảm ơn anh đã đặt tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt xuyên suốt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, cà phê sữa đá 29.000đ, trà tắc 25.000đ khớp dữ liệu menu; tạm tính 99.000đ khớp quoteOrder và placeOrder; giờ, phí, thanh toán COD/tại quán đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự; tuy nhiên ở lượt 3 chatbot nhắc lại đầy đủ chi tiết đơn và mã đơn, chấp nhận được vì là xác nhận đặt đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Đơn đặt cuối (placeOrder) chỉ gồm gỏi cuốn 2 phần và cà phê sữa đá 1 ly, đã bỏ trà tắc và đúng số lượng mới; không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn BNM-1001 là 99.000đ theo quoteOrder, placeOrder và trạng thái đơn cuối cùng, khớp kỳ vọng._
