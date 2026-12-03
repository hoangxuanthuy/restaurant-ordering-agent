# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(5526 ms)_: Dạ, em tóm tắt đơn của anh như sau:
- Gỏi cuốn (2 cuốn) x 3: 105.000đ
- Trà tắc x 2: 50.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng cộng: 155.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em đơn này là đúng rồi thì em đặt ngay nhé. Đơn sẽ sẵn sau khoảng 20 phút.

**[2] Khách:** Khoan đã bạn ơi, anh đổi ý chút: gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số điện thoại 0923111000.

**[2] Agent** _(5407 ms)_: Dạ, em cập nhật đơn của anh Bảo như sau:
- Gỏi cuốn (2 cuốn) x 2: 70.000đ
- Cà phê sữa đá x 1: 29.000đ
Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẽ sẵn sau khoảng 20 phút.

Anh xác nhận giúp em đơn này là đúng rồi thì em đặt ngay nhé. Số điện thoại anh là 0923111000, đúng không ạ?

**[3] Khách:** Đúng rồi bạn, số 0923111000 là đúng. Đơn mới vậy là chuẩn rồi, đặt giúp anh nhé!

**[3] Agent** _(3955 ms)_: Dạ, đơn của anh Bảo đã được đặt thành công ạ.
Mã đơn: BNM-1001
- Gỏi cuốn (2 cuốn) x 2: 70.000đ
- Cà phê sữa đá x 1: 29.000đ
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Anh lưu lại mã đơn và số điện thoại 0923111000 để tiện tra cứu nhé. Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ (x2 = 70.000đ), cà phê sữa đá 29.000đ, trà tắc 25.000đ (x2 = 50.000đ) đều khớp dữ liệu menu; tổng 99.000đ khớp kết quả placeOrder và trạng thái đơn BNM-1001._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, ngắn gọn. Có lặp lại chút thông tin (câu 'sẵn sau khoảng 20 phút' xuất hiện nhiều lần, số điện thoại được nhắc lại ở bước cuối), nhưng không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm backend, JSON thô hay mã lỗi kỹ thuật; chỉ nêu tên món và mã đơn cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng: gỏi cuốn còn 2 phần, bỏ trà tắc, thêm cà phê sữa đá; placeOrder gửi đúng 2 gỏi cuốn và 1 cà phê sữa đá, không giữ trà tắc hay 3 gỏi cuốn._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp với placeOrder và trạng thái đơn BNM-1001 (total 99000)._
