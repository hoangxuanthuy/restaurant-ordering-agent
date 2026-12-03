# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3725 ms)_: Dạ em báo giá đơn tự đến lấy của anh như sau:

- **Gỏi cuốn (2 cuốn)**: 3 phần × 35.000đ = 105.000đ
- **Trà tắc**: 2 ly × 25.000đ = 50.000đ

**Tạm tính:** 155.000đ
**Giảm giá:** 0đ
**Phí giao:** 0đ (tự đến lấy)
**Tổng cộng:** 155.000đ, thanh toán tiền mặt khi nhận

Anh cho em xin tên và số điện thoại di động để em lên đơn. Nếu anh muốn thêm ghi chú gì thì anh nói luôn nhé.

**[2] Khách:** Ừ, em lên đơn cho anh tên Bảo, số 0923111000. Mà khoan, anh đổi lại chút: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá nhé.

**[2] Agent** _(3310 ms)_: Dạ em đã cập nhật đơn tự đến lấy của anh:

- **Gỏi cuốn (2 cuốn)**: 2 phần × 35.000đ = 70.000đ
- **Cà phê sữa đá**: 1 ly × 29.000đ = 29.000đ

**Tạm tính:** 99.000đ
**Giảm giá:** 0đ
**Phí giao:** 0đ (tự đến lấy)
**Tổng cộng:** 99.000đ, thanh toán tiền mặt khi nhận

Em ghi tên anh là Bảo, số 0923111000. Anh xác nhận để em lên đơn nhé?

**[3] Khách:** Đúng rồi, em lên đơn giúp anh nhé. Anh qua lấy khoảng 30 phút nữa.

**[3] Agent** _(2658 ms)_: Dạ đơn của anh đã được lên xong ạ.

- **Mã đơn:** BNM-1001
- **Tên:** Bảo, SĐT 0923111000
- **Món:** 2 phần gỏi cuốn (2 cuốn/phần), 1 cà phê sữa đá
- **Tổng cộng:** 99.000đ, thanh toán tiền mặt khi nhận
- **Hình thức:** Tự đến lấy, khoảng 30 phút nữa

Anh qua lấy đơn sau 30 phút ạ. Cảm ơn anh!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["goi cuon"]`
- `searchMenu` ok `["tra tac"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}]}]`
- `searchMenu` ok `["ca phe sua da"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]},{"name":"Bảo","phone":"0923111000"},"Khách qua lấy khoảng 30 phút nữa."]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, trà tắc 25.000đ và cà phê sữa đá 29.000đ đều khớp menu; tạm tính 155.000đ và 99.000đ tính đúng, khớp quoteOrder và placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, rõ ràng; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị mã đơn và thông tin đơn cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật còn 2 gỏi cuốn, bỏ trà tắc, thêm 1 cà phê sữa đá; placeOrder được gọi đúng với items gỏi cuốn x2 và cà phê sữa đá x1, không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng đơn cuối là 99.000đ, khớp với kết quả quoteOrder và trạng thái đơn BNM-1001 (total 99000)._
