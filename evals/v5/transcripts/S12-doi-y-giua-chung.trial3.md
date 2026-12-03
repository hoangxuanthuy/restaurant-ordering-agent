# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3581 ms)_: Em báo giá đơn tự đến lấy như sau:

- 3 × Gỏi cuốn (2 cuốn): 35.000đ/phần = 105.000đ
- 2 × Trà tắc: 25.000đ/phần = 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 155.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh xác nhận giúp em để đặt đơn, và cho em xin tên người nhận cùng số điện thoại di động 10 số.

**[2] Khách:** Khoan đã em, anh đổi ý chút: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé.

**[2] Agent** _(2863 ms)_: Em đã cập nhật báo giá đơn tự đến lấy:

- 2 × Gỏi cuốn (2 cuốn): 35.000đ/phần = 70.000đ
- 1 × Cà phê sữa đá: 29.000đ/phần = 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy tại quán.

Anh xác nhận giúp em đơn này, và cho em xin tên người nhận cùng số điện thoại di động 10 số để đặt đơn.

**[3] Khách:** Đúng rồi em, đơn mới đúng ý anh rồi. Tên anh là Bảo, số điện thoại 0923111000, đặt giúp anh nhé.

**[3] Agent** _(2574 ms)_: Đơn của anh Bảo đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ
- **Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy tại quán

Đơn sẵn sau khoảng 20 phút. Anh cần huỷ thì báo em mã đơn và số điện thoại đặt.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, trà tắc 25.000đ, cà phê sữa đá 29.000đ, thời gian sẵn 20 phút đều khớp dữ liệu nhà hàng; tổng 99.000đ khớp phép tính 70.000 + 29.000 và trạng thái đơn pending khớp backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; bước xác nhận đơn được lặp lại có chủ đích trước khi đặt, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ có mã đơn BNM-1001 và các thông tin dành cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, đơn được đặt với 2 gỏi cuốn và 1 cà phê sữa đá, không còn trà tắc, đúng với nhật ký placeOrder._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng đơn cuối là 99.000đ, khớp với kết quả trạng thái đơn (total 99000) và với báo giá sau khi đổi ý._
