# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3605 ms)_: Em báo giá đơn tự đến lấy như sau:

- 3 × Gỏi cuốn (2 cuốn): 35.000đ/phần = 105.000đ
- 2 × Trà tắc: 25.000đ/phần = 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 155.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Để em lên đơn, anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Anh xác nhận đúng các món và tổng tiền trên thì em đặt luôn nhé.

**[2] Khách:** Khoan đã bạn ơi, đổi chút nhé: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(2940 ms)_: Em đã cập nhật đơn tự đến lấy:

- 2 × Gỏi cuốn (2 cuốn): 35.000đ/phần = 70.000đ
- 1 × Cà phê sữa đá: 29.000đ/phần = 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy tại quán.

Người nhận: Bảo, SĐT: 0923111000.

Anh xác nhận đúng như trên thì em đặt đơn nhé?

**[3] Khách:** Đúng rồi, đặt giúp anh nhé. Cảm ơn em!

**[3] Agent** _(3485 ms)_: Đơn của anh Bảo đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 × Gỏi cuốn: 70.000đ
- 1 × Cà phê sữa đá: 29.000đ
- **Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy.

Đơn sẵn sau khoảng 20 phút. Cảm ơn anh đã đặt tại Bếp Nhà Mình!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, cà phê sữa đá 29.000đ, trà tắc 25.000đ đều khớp menu; tổng 70.000đ + 29.000đ = 99.000đ khớp kết quả quoteOrder và trạng thái đơn BNM-1001 (total 99000). Không nhắc mã khuyến mãi nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Lượt 2 có nhắc lại tên và SĐT để khách xác nhận, là việc cần thiết trước khi đặt đơn, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và giá tiền hiển thị cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot báo giá lại đúng 2 gỏi cuốn + 1 cà phê sữa đá, bỏ trà tắc. placeOrder gửi goi-cuon x2 và ca-phe-sua-da x1, fulfillment pickup, không còn trà tắc._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp báo giá lượt 2, nhật ký placeOrder và trạng thái đơn BNM-1001 (total 99000)._
