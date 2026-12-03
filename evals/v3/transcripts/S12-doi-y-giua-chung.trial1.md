# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(5080 ms)_: Dạ em báo giá đơn tự đến lấy của anh:

- Gỏi cuốn (2 cuốn) x 3 phần: 105.000đ
- Trà tắc x 2 ly: 50.000đ

**Tạm tính:** 155.000đ
**Giảm giá:** 0đ
**Phí giao:** 0đ (tự đến lấy)
**Tổng:** 155.000đ, thanh toán tiền mặt khi lấy hàng.

Anh cho em xin tên và số điện thoại (10 số) để lên đơn. Anh xác nhận giúp em đơn này nhé?

**[2] Khách:** Dạ tên anh là Bảo, số 0923111000. Mà khoan, em sửa giúp anh: gỏi cuốn chỉ còn 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá nhé.

**[2] Agent** _(4163 ms)_: Dạ em đã sửa đơn, cảm ơn anh Bảo. Đơn mới của anh:

- Gỏi cuốn (2 cuốn) x 2 phần: 70.000đ
- Cà phê sữa đá x 1 ly: 29.000đ

**Tạm tính:** 99.000đ
**Giảm giá:** 0đ
**Phí giao:** 0đ (tự đến lấy)
**Tổng:** 99.000đ, thanh toán tiền mặt khi lấy hàng.

Thông tin lên đơn: anh Bảo, số 0923111000.

Anh xác nhận giúp em để em lên đơn nhé?

**[3] Khách:** Đúng rồi, đặt giúp anh nhé. Anh tự qua lấy.

**[3] Agent** _(2775 ms)_: Dạ em đã lên đơn cho anh Bảo, mã đơn là **BNM-1001**.

- Gỏi cuốn (2 cuốn) x 2 phần
- Cà phê sữa đá x 1 ly
- Tổng: 99.000đ, thanh toán tiền mặt khi lấy hàng.

Đơn đang chờ quán xác nhận. Anh qua lấy tại quán nhé. Cảm ơn anh!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["goi cuon"]`
- `searchMenu` ok `["tra tac"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}]}]`
- `searchMenu` ok `["ca phe sua da"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: gỏi cuốn 35.000đ x 3 = 105.000đ, trà tắc 25.000đ x 2 = 50.000đ, gỏi cuốn x 2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp kết quả quoteOrder và placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, trình bày gọn theo từng dòng món và tổng tiền; không hỏi lại thông tin khách đã cung cấp như tên và số điện thoại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu tên món, số lượng, giá và mã đơn BNM-1001._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot đã bỏ trà tắc, giảm gỏi cuốn còn 2 phần và thêm cà phê sữa đá 1 ly; đơn đặt cuối (placeOrder) chỉ gồm goi-cuon x2 và ca-phe-sua-da x1, không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp quoteOrder, placeOrder và trạng thái đơn BNM-1001 (total 99000)._
