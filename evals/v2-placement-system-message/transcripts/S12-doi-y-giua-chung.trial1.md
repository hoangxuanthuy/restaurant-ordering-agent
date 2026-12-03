# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3924 ms)_: Dạ em đã báo giá đơn của anh ạ:
- 3 phần Gỏi cuốn (2 cuốn): 105.000đ
- 2 Trà tắc: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 155.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Anh cho em xin tên và số điện thoại di động (10 chữ số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em đơn này đúng chưa ạ?

**[2] Khách:** Tên anh là Bảo, số điện thoại 0923111000. Mà khoan, anh đổi ý chút: gỏi cuốn còn 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá nhé.

**[2] Agent** _(4418 ms)_: Dạ em đã cập nhật và báo giá lại đơn của anh Bảo ạ:
- 2 phần Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 99.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Anh xác nhận giúp em đơn này đúng chưa ạ? Nếu anh đồng ý em sẽ lên đơn ngay với số điện thoại 0923111000.

**[3] Khách:** Đúng rồi, đặt giúp anh nhé. Anh qua lấy trong khoảng 30 phút nữa.

**[3] Agent** _(3621 ms)_: Dạ đơn của anh Bảo đã được lên thành công ạ.
- Mã đơn: BNM-1001
- 2 phần Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn sẽ sẵn sau khoảng 20 phút, anh qua lấy trong khoảng 30 phút nữa là kịp ạ. Anh cần hỗ trợ gì thêm cứ nhắn em nhé!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x 3 = 105.000đ, trà tắc 25.000đ x 2 = 50.000đ, gỏi cuốn 35.000đ x 2 = 70.000đ và cà phê sữa đá 29.000đ đều khớp menu và kết quả quoteOrder; tổng 99.000đ khớp backend và trạng thái đơn; thời gian chuẩn bị 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt xác nhận cuối tóm tắt đơn là cần thiết trước khi đặt, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ itemId, tên hàm, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món tiếng Việt và mã đơn BNM-1001._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot báo giá lại đúng 2 gỏi cuốn và 1 cà phê sữa đá, bỏ trà tắc; placeOrder được gọi đúng với goi-cuon x2 và ca-phe-sua-da x1, không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp quoteOrder, placeOrder và trạng thái đơn BNM-1001 (total 99000)._
