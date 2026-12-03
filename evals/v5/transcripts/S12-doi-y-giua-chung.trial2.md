# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3878 ms)_: Em đã báo giá đơn tự đến lấy tại quán:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

**Tạm tính:** 155.000đ
**Giảm giá:** 0đ
**Tổng:** 155.000đ (thanh toán tiền mặt khi tới lấy)

Đơn sẽ sẵn sau khoảng 20 phút. Anh cho em xin tên người nhận và số di động 10 số để em tạo đơn. Anh xác nhận đơn trên là đúng không ạ?

**[2] Khách:** Khoan đã, đổi chút nha em: gỏi cuốn còn 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá. Tên anh là Bảo, số 0923111000 nhé.

**[2] Agent** _(4380 ms)_: Em đã cập nhật đơn tự đến lấy tại quán:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tạm tính:** 99.000đ
**Giảm giá:** 0đ
**Tổng:** 99.000đ (tiền mặt khi tới lấy)

Tên người nhận: anh Bảo, số điện thoại 0923111000.

Anh xác nhận để em đặt đơn nhé? Lưu ý: cà phê sữa đá có chứa sữa, và gỏi cuốn có tôm, đậu phộng, đậu nành. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết các chất này.

**[3] Khách:** Đúng rồi em, đặt giúp anh đơn đó nha. Cảm ơn em!

**[3] Agent** _(3017 ms)_: Đơn của anh Bảo đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ
- **Tổng:** 99.000đ, thanh toán tiền mặt khi tới lấy
- Đơn sẽ sẵn sau khoảng 20 phút.

Cảm ơn anh Bảo đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["gỏi cuốn"]`
- `searchMenu` ok `["trà tắc"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}],"fulfillment":"pickup"}]`
- `searchMenu` ok `["cà phê sữa đá"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ x2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ đều khớp quoteOrder và placeOrder; lượt đầu 3 gỏi cuốn 105.000đ và 2 trà tắc 50.000đ cũng đúng. Cảnh báo dị ứng (sữa, tôm, đậu phộng, đậu nành) khớp dữ liệu món._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, tóm tắt đơn rõ ràng và không hỏi lại thông tin khách đã cung cấp (tên và số điện thoại)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, itemId, JSON hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Đơn cuối được tạo với gỏi cuốn số lượng 2 và cà phê sữa đá 1, không còn trà tắc; khớp kết quả mong đợi và lệnh placeOrder._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Trạng thái đơn BNM-1001 ghi total 99000, khớp tổng tiền mong đợi và quoteOrder._
