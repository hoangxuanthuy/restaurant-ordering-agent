# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(5563 ms)_: Dạ, em tóm tắt đơn của anh/chị ạ:
- Gỏi cuốn (2 cuốn) x3: 105.000đ
- Trà tắc x2: 50.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 155.000đ, thanh toán tiền mặt tại quán.

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để nhận đơn. Đơn sẵn sau khoảng 20 phút. Anh/chị xác nhận đúng món và tổng tiền này thì em đặt đơn ạ?

**[2] Khách:** Khoan đã, anh đổi ý chút: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé.

**[2] Agent** _(3654 ms)_: Dạ, em cập nhật đơn của anh/chị ạ:
- Gỏi cuốn (2 cuốn) x2: 70.000đ
- Cà phê sữa đá x1: 29.000đ
Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 99.000đ, thanh toán tiền mặt tại quán.

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để nhận đơn nhé. Đơn sẵn sau khoảng 20 phút. Anh/chị xác nhận đúng món và tổng tiền này thì em đặt đơn ạ?

**[3] Khách:** Ừ đúng rồi, gỏi cuốn 2 phần và 1 cà phê sữa đá, tổng 99.000đ. Tên anh là Bảo, số 0923111000 nhé, đặt giúp anh.

**[3] Agent** _(4268 ms)_: Dạ, đơn của anh Bảo đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Gỏi cuốn (2 cuốn) x2: 70.000đ
- Cà phê sữa đá x1: 29.000đ
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Anh có thể đến quán 88 Nguyễn Đình Chiểu, Quận 1 để lấy ạ. Anh giữ mã đơn BNM-1001 và số điện thoại đặt đơn để tra cứu hoặc huỷ khi cần. Cảm ơn anh Bảo, hẹn gặp anh ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Gỏi cuốn 35.000đ x2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp menu và backend quoteOrder/placeOrder. Địa chỉ quán khớp dữ liệu nhà hàng. Không có mã khuyến mãi nào được áp dụng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, tóm tắt đơn rõ ràng. Việc hỏi tên và số điện thoại là thông tin khách chưa cung cấp ở lượt đó, không phải hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật. Chỉ hiển thị tên món, số lượng, giá và mã đơn._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng: gỏi cuốn giảm còn 2 phần, trà tắc đã bỏ hẳn, cà phê sữa đá 1 phần được thêm. Backend placeOrder chỉ chứa gỏi cuốn x2 và cà phê sữa đá x1, không còn món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp kết quả quoteOrder và trạng thái đơn BNM-1001 (total 99000)._
