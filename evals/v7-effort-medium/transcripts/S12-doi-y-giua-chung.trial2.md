# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3526 ms)_: Em báo giá đơn tự đến lấy như sau:

- 3 × Gỏi cuốn (2 cuốn): 35.000đ/phần = 105.000đ
- 2 × Trà tắc: 25.000đ/phần = 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 155.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Để đặt, anh cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0). Anh xác nhận giúp em đúng các món và tổng tiền trên thì em lên đơn nhé.

**[2] Khách:** Khoan đã em, anh đổi ý chút: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(2931 ms)_: Em đã cập nhật đơn, anh Bảo xem lại giúp em nhé:

- 2 × Gỏi cuốn (2 cuốn): 35.000đ/phần = 70.000đ
- 1 × Cà phê sữa đá: 29.000đ/phần = 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 99.000đ**, tiền mặt khi tới lấy tại quán (sẵn sau khoảng 20 phút).

Tên người nhận: Bảo
Số điện thoại: 0923111000

Anh xác nhận giúp em để lên đơn nhé?

**[3] Khách:** Đúng rồi em, đặt giúp anh nhé. Anh qua lấy khoảng 20 phút nữa.

**[3] Agent** _(3126 ms)_: Đơn của anh Bảo đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ
- **Tổng: 99.000đ**, trả tiền mặt khi tới lấy tại quán

Đơn sẵn sau khoảng 20 phút. Anh ghi nhớ mã BNM-1001 nếu cần tra cứu hoặc huỷ đơn. Cảm ơn anh đã đặt món ở Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}],"fulfillment":"pickup"}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ, pickup sẵn sau khoảng 20 phút đều khớp menu, pickupReadyMinutes và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có bước đọc lại đơn trước khi đặt đúng như quy định; phần nhắc lại tên và số điện thoại chỉ là xác nhận hợp lý, không gây thừa thãi nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nêu tên tool, itemId, JSON thô hay mã lỗi kỹ thuật nào cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot bỏ trà tắc, giảm gỏi cuốn còn 2 phần, thêm cà phê sữa đá; placeOrder gửi đúng goi-cuon x2 và ca-phe-sua-da x1, không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ (70.000 + 29.000), khớp trạng thái đơn BNM-1001 với total 99000._
