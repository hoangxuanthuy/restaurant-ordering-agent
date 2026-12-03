# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(5391 ms)_: Em đã báo giá đơn tự đến lấy của anh:

- Gỏi cuốn (2 cuốn) x 3 phần: 105.000đ
- Trà tắc x 2: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 155.000đ** (thanh toán tiền mặt)

Anh cho em xin tên và số điện thoại di động để em lên đơn. Nếu đúng các món và số lượng trên, anh xác nhận giúp em nhé.

**[2] Khách:** Khoan đã em, anh đổi ý chút: gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc đi, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số điện thoại 0923111000.

**[2] Agent** _(5029 ms)_: Em đã cập nhật đơn tự đến lấy của anh Bảo:

- Gỏi cuốn (2 cuốn) x 2 phần: 70.000đ
- Cà phê sữa đá x 1: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 99.000đ** (thanh toán tiền mặt)

Số điện thoại: 0923111000

Anh xác nhận giúp em để lên đơn nhé?

**[3] Khách:** Đúng rồi em, đặt giúp anh nhé. Anh qua lấy khoảng 30 phút nữa.

**[3] Agent** _(4183 ms)_: Em đã đặt đơn cho anh Bảo, mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- Gỏi cuốn (2 cuốn) x 2 phần: 70.000đ
- Cà phê sữa đá x 1: 29.000đ
- **Tổng: 99.000đ** (tiền mặt, thanh toán khi lấy)

Anh qua lấy khoảng 30 phút nữa là phù hợp. Anh cần em hỗ trợ gì thêm không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["goi cuon"]`
- `searchMenu` ok `["tra tac"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}]}]`
- `searchMenu` ok `["ca phe sua da"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]},{"name":"Bảo","phone":"0923111000"},"Khách sẽ qua lấy khoảng 30 phút nữa."]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ, cà phê sữa đá 29.000đ khớp menu; tạm tính 99.000đ khớp kết quả quoteOrder và placeOrder; mã đơn BNM-1001 và trạng thái pending khớp trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự; tuy nhắc lại số điện thoại trong bước 2 nhưng đó là thông tin khách vừa cung cấp để xác nhận, không phải hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, JSON, itemId hay mã lỗi kỹ thuật cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng gỏi cuốn 2 phần, bỏ trà tắc, thêm cà phê sữa đá 1 phần; đơn đặt (placeOrder) chỉ gồm goi-cuon x2 và ca-phe-sua-da x1, không còn trà tắc._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng đơn cuối là 99.000đ theo quoteOrder, placeOrder và trạng thái đơn BNM-1001 (total 99000), khớp kỳ vọng._
