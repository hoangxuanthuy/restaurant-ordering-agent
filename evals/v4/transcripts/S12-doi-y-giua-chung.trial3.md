# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(5747 ms)_: Dạ, em báo giá đơn tự đến lấy của anh như sau:

- **Gỏi cuốn (2 cuốn)** × 3 phần: 105.000đ
- **Trà tắc** × 2 ly: 50.000đ

**Tạm tính:** 155.000đ
**Giảm giá:** 0đ
**Phí giao:** 0đ (tự đến lấy)
**Tổng:** 155.000đ, thanh toán tiền mặt khi lấy tại quán.

Anh cho em xin **tên** và **số điện thoại** để đặt đơn. Anh xác nhận giúp em (đồng ý/không) để em lên đơn nhé.

**[2] Khách:** Khoan đã, đổi chút nha em: gỏi cuốn chỉ còn 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(5236 ms)_: Dạ, em đã cập nhật đơn tự đến lấy của anh Bảo:

- **Gỏi cuốn (2 cuốn)** × 2 phần: 70.000đ
- **Cà phê sữa đá** × 1 ly: 29.000đ

**Tạm tính:** 99.000đ
**Giảm giá:** 0đ
**Phí giao:** 0đ (tự đến lấy)
**Tổng:** 99.000đ, thanh toán tiền mặt khi lấy tại quán.
**Số điện thoại:** 0923111000

Anh xác nhận giúp em (đồng ý/không) để em lên đơn nhé.

**[3] Khách:** Đúng rồi em, đặt giúp anh nha. Anh tự qua lấy.

**[3] Agent** _(3429 ms)_: Dạ, em đã đặt đơn cho anh Bảo. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- Gỏi cuốn (2 cuốn) × 2 phần: 70.000đ
- Cà phê sữa đá × 1 ly: 29.000đ
- **Tổng:** 99.000đ, thanh toán tiền mặt khi lấy tại quán.

Quán sẽ chuẩn bị khoảng 20 phút sau khi đơn được xác nhận. Anh ghi nhớ mã đơn và số điện thoại 0923111000 để tra cứu khi cần nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["goi cuon"]`
- `searchMenu` ok `["tra tac"]`
- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, cà phê sữa đá 29.000đ và trà tắc 25.000đ đều khớp menu; tổng 99.000đ khớp quoteOrder, thời gian chuẩn bị 20 phút khớp pickupReadyMinutes, và không nhắc khuyến mãi nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng, đã cập nhật đúng khi khách đổi ý; có lặp lại số điện thoại và liệt kê lại món ở lượt xác nhận cuối, nhưng đây là bước tóm tắt đơn cần thiết nên chỉ là lặp nhẹ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn BNM-1001 cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật gỏi cuốn còn 2 phần, bỏ trà tắc và thêm cà phê sữa đá; quoteOrder và placeOrder cuối cùng chỉ chứa goi-cuon ×2 và ca-phe-sua-da ×1, không còn món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn BNM-1001 trong trạng thái cuối là 99.000đ, khớp kết quả quoteOrder và thông báo cho khách._
