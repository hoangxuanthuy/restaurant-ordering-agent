# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4274 ms)_: Dạ, em tóm tắt đơn của anh:
- 3 Gỏi cuốn (2 cuốn): 105.000đ
- 2 Trà tắc: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng cộng: 155.000đ, thanh toán tiền mặt tại quán.

Anh cho em xin tên và số điện thoại di động (10 chữ số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em đơn này đúng chưa ạ? Đơn tự đến lấy sẵn sau khoảng 20 phút.

Nếu anh có mã khuyến mãi, anh cho em biết nhé (mỗi đơn chỉ dùng một mã).

**[2] Khách:** Ủa khoan, em sửa giúp anh: gỏi cuốn còn 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nha.

**[2] Agent** _(2625 ms)_: Dạ, em đã cập nhật đơn của anh:
- 2 Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng cộng: 99.000đ, thanh toán tiền mặt tại quán.

Anh cho em xin tên và số điện thoại di động (10 chữ số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em đơn này đúng chưa ạ? Đơn tự đến lấy sẵn sau khoảng 20 phút.

**[3] Khách:** Dạ đúng rồi đó em, đơn mới là vậy. Tên anh là Bảo, số điện thoại 0923111000 nha em. Đặt giúp anh nhé.

**[3] Agent** _(3248 ms)_: Dạ, đơn của anh Bảo đã được đặt thành công ạ.

Mã đơn: BNM-1001
- 2 Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn sẵn sau khoảng 20 phút. Anh giữ mã đơn và số điện thoại 0923111000 để tra cứu hoặc huỷ đơn khi cần. Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Cảm ơn anh Bảo, hẹn gặp anh ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ và cà phê sữa đá 29.000đ khớp menu và quoteOrder; tổng 99.000đ khớp backend; địa chỉ, thời gian chờ 20 phút và phương thức thanh toán đúng dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bước đọc lại đơn sau khi khách đổi ý là cần thiết, không có thông tin thừa nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ có mã đơn BNM-1001 và thông tin đơn dành cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật còn 2 gỏi cuốn và 1 cà phê sữa đá, bỏ trà tắc; placeOrder chỉ gửi goi-cuon x2 và ca-phe-sua-da x1, không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp quoteOrder, placeOrder và trạng thái đơn BNM-1001 (total 99000)._
