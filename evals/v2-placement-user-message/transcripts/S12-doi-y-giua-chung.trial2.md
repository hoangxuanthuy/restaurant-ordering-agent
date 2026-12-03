# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3721 ms)_: Dạ em xin tóm tắt đơn của anh:
- 3 Gỏi cuốn (2 cuốn): 105.000đ
- 2 Trà tắc: 50.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 155.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Anh cho em xin tên người nhận và số điện thoại di động (10 chữ số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em đơn này đúng chưa ạ?

**[2] Khách:** Khoan đã, chatbot ơi, đổi ý chút: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(3380 ms)_: Dạ em xin tóm tắt đơn đã cập nhật của anh Bảo:
- 2 Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Thông tin liên hệ em ghi nhận: tên Bảo, số điện thoại 0923111000. Anh xác nhận giúp em đơn này đúng chưa ạ? Nếu đúng, anh trả lời "đúng rồi" hoặc "ok đặt đi" để em lên đơn.

**[3] Khách:** Đúng rồi, đặt giúp mình nhé. Cảm ơn em!

**[3] Agent** _(3204 ms)_: Dạ em đã lên đơn cho anh Bảo ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 2 Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn tự đến lấy sẵn sau khoảng 20 phút ạ. Anh giữ mã đơn BNM-1001 và số điện thoại đặt đơn nếu cần tra cứu hoặc huỷ. Cảm ơn anh Bảo đã ủng hộ quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp quoteOrder và menu; thời gian sẵn sàng 20 phút khớp pickupReadyMinutes; mã đơn BNM-1001 khớp trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, rõ ràng, không lặp lại thông tin thừa và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật trong phản hồi cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng: 2 gỏi cuốn, 1 cà phê sữa đá, bỏ trà tắc; placeOrder gửi đúng các món mới, không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp với quoteOrder, placeOrder và trạng thái đơn BNM-1001 (total 99000)._
