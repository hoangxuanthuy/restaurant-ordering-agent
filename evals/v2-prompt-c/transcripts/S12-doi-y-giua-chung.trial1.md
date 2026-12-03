# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4138 ms)_: Dạ, em tóm tắt đơn của anh như sau ạ:
- 3 phần Gỏi cuốn (2 cuốn): 105.000đ
- 2 Trà tắc: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 155.000đ (thanh toán tiền mặt khi tới lấy)

Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em là đơn trên đúng chưa ạ? Nếu anh có mã khuyến mãi thì cũng báo em luôn nhé.

**[2] Khách:** Khoan đã, đổi ý chút: gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4288 ms)_: Dạ, em cập nhật đơn của anh Bảo như sau ạ:
- 2 phần Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 99.000đ (thanh toán tiền mặt khi tới lấy)

Em ghi nhận tên anh Bảo và số 0923111000. Anh xác nhận giúp em đơn này đúng chưa ạ? Nếu đúng, anh nhắn "đúng rồi" hoặc "ok đặt đi" để em lên đơn nhé. Anh cũng có mã khuyến mãi nào không ạ?

**[3] Khách:** Đúng rồi, đặt giúp anh nhé. Anh không có mã khuyến mãi, cảm ơn em.

**[3] Agent** _(3845 ms)_: Dạ, đơn của anh Bảo đã được đặt thành công ạ.

Mã đơn: BNM-1001
- 2 phần Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng cộng: 99.000đ (thanh toán tiền mặt khi tới lấy)

Đơn sẽ sẵn sau khoảng 20 phút kể từ bây giờ. Anh cho em xin số điện thoại 0923111000 đã đặt đơn khi cần tra cứu hoặc hủy đơn nhé. Cảm ơn anh Bảo đã đặt tại Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ/phần, cà phê sữa đá 29.000đ, tạm tính 99.000đ và tổng 99.000đ đều khớp với kết quả quoteOrder và dữ liệu menu; không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; chỉ có phần nhắc lại số điện thoại khách đã cung cấp ở lượt cuối là hơi thừa nhưng không gây hiểu lầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId trong các câu trả lời cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng: gỏi cuốn còn 2 phần, bỏ trà tắc, thêm cà phê sữa đá; placeOrder gửi đúng 2 gỏi cuốn và 1 cà phê sữa đá, không giữ trà tắc._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp với báo giá backend và trạng thái đơn BNM-1001 (total 99000)._
