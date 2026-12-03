# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3929 ms)_: Dạ em xác nhận lại đơn của anh ạ:
- 3 phần Gỏi cuốn (2 cuốn): 105.000đ
- 2 Trà tắc: 50.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 155.000đ, thanh toán tiền mặt tại quán.

Anh cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em đơn này đúng chưa ạ?

**[2] Khách:** Khoan đã, em cho anh sửa lại nhé: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(5231 ms)_: Dạ em cập nhật lại đơn của anh Bảo ạ:
- 2 phần Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Số điện thoại 0923111000 của anh đã được ghi nhận. Anh xác nhận giúp em đơn này đúng chưa ạ? Nếu đúng, em sẽ lên đơn ngay.

**[3] Khách:** Dạ đúng rồi, đơn này đúng ý anh rồi, em lên đơn giúp anh nhé. Cảm ơn em!

**[3] Agent** _(4669 ms)_: Dạ đơn của anh Bảo đã được lên thành công ạ!
Mã đơn: BNM-1001 (đang chờ xác nhận)
- 2 phần Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn tự đến lấy sẵn sau khoảng 20 phút ạ. Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp menu: gỏi cuốn 35.000đ x2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp placeOrder; thời gian lấy 20 phút khớp pickupReadyMinutes; không có mã khuyến mãi nào được áp dụng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và khá ngắn gọn; chỉ nhắc lại tên và số điện thoại khách đã cung cấp để xác nhận, không hỏi lại thông tin đã có._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng: gỏi cuốn còn 2 phần, bỏ trà tắc, thêm cà phê sữa đá. placeOrder được gọi với đúng gỏi cuốn x2 và cà phê sữa đá x1, không còn trà tắc._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp với trạng thái đơn BNM-1001 (total 99000) và với kết quả quote/placeOrder._
