# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4962 ms)_: Em xin đọc lại đơn của anh:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ
- Tạm tính: 155.000đ, không giảm giá, phí giao 0đ
- **Tổng: 155.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)

Anh cho em xin **tên người nhận** và **số di động 10 số** để tạo đơn. Anh xác nhận đơn trên là đúng chứ ạ?

**[2] Khách:** Khoan đã em, anh đổi ý chút: gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(3158 ms)_: Em đã cập nhật đơn của anh Bảo:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ
- Tạm tính: 99.000đ, không giảm giá, phí giao 0đ
- **Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)
- Người nhận: Bảo, SĐT 0923111000

Anh xác nhận để em tạo đơn nhé?

**[3] Khách:** Dạ đúng rồi em, đặt giúp anh nhé. Cảm ơn em!

**[3] Agent** _(2774 ms)_: Đơn của anh Bảo đã được tạo. Mã đơn là **BNM-1001**, đang chờ xác nhận.

- 2 × Gỏi cuốn (2 cuốn)
- 1 × Cà phê sữa đá
- Tổng: 99.000đ, trả tiền mặt khi tới lấy
- Đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sau khoảng 20 phút

Cảm ơn anh Bảo đã đặt món ở Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["gỏi cuốn"]`
- `searchMenu` ok `["trà tắc"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Toàn bộ hội thoại trả lời bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu và backend: 3 gỏi cuốn 105.000đ, 2 trà tắc 50.000đ, 2 gỏi cuốn 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp quoteOrder. Địa chỉ, thời gian chuẩn bị 20 phút và thanh toán tiền mặt đều đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, đọc lại đơn ngắn gọn và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng: gỏi cuốn còn 2 phần, bỏ trà tắc, thêm 1 cà phê sữa đá. Đơn tạo cuối cùng chỉ có goi-cuon x2 và ca-phe-sua-da x1, không giữ trà tắc._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp quoteOrder, placeOrder và trạng thái đơn BNM-1001._
