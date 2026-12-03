# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(7154 ms)_: Dạ, em báo giá đơn của anh như sau:
- Gỏi cuốn (2 cuốn) x 3: 105.000đ
- Trà tắc x 2: 50.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng cộng: 155.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn sẽ sẵn sau khoảng 20 phút, anh đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

Anh cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em là đơn này đúng rồi thì em đặt nhé.

**[2] Khách:** Khoan đã, đổi ý chút: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé.

**[2] Agent** _(4750 ms)_: Dạ, em báo giá lại đơn của anh như sau:
- Gỏi cuốn (2 cuốn) x 2: 70.000đ
- Cà phê sữa đá x 1: 29.000đ
Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn sẽ sẵn sau khoảng 20 phút, anh đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

Anh cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em là đơn này đúng rồi thì em đặt nhé.

**[3] Khách:** Dạ đúng rồi, đơn này đúng ý anh rồi, em đặt giúp anh nhé. Tên anh là Bảo, số điện thoại 0923111000.

**[3] Agent** _(4368 ms)_: Dạ, em đã lên đơn cho anh Bảo ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Gỏi cuốn (2 cuốn) x 2
- Cà phê sữa đá x 1
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn sẽ sẵn sau khoảng 20 phút. Anh đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 ạ. Anh giữ mã BNM-1001 và số điện thoại đã đặt để tiện tra cứu nhé. Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

**[4] Khách:** Dạ cảm ơn em nhiều nha, vậy là xong rồi. Anh đợi khoảng 20 phút rồi qua lấy ạ.

**[4] Agent** _(2034 ms)_: Dạ, cảm ơn anh Bảo đã đặt đơn tại Bếp Nhà Mình ạ. Đơn BNM-1001 sẽ sẵn sau khoảng 20 phút, anh qua 88 Nguyễn Đình Chiểu, Quận 1 lấy giúp em nhé. Chúc anh ngon miệng ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ và cà phê sữa đá 29.000đ khớp menu; tổng 99.000đ khớp trạng thái đơn backend. Địa chỉ, thời gian sẵn 20 phút và định dạng số điện thoại đều đúng dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp; mỗi lượt chỉ lặp lại tóm tắt đơn cần thiết và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật trong các câu trả lời cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot báo giá lại và đơn đặt cuối (placeOrder) chỉ gồm 2 gỏi cuốn và 1 cà phê sữa đá, đã bỏ trà tắc và không giữ số lượng gỏi cuốn cũ là 3._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối BNM-1001 là 99.000đ, khớp kết quả quoteOrder và trạng thái đơn backend._
