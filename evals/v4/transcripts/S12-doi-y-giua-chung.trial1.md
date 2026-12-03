# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(5683 ms)_: Dạ, em báo giá đơn tự đến lấy của anh:

- **Gỏi cuốn (2 cuốn)** × 3 phần: 105.000đ
- **Trà tắc** × 2 ly: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 155.000đ**, thanh toán tiền mặt khi lấy.

Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận đặt đơn này giúp em nhé?

**[2] Khách:** Khoan đã bạn ơi, cho anh đổi lại: gỏi cuốn chỉ còn 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nha.

**[2] Agent** _(4399 ms)_: Dạ, em đã đổi đơn tự đến lấy theo yêu cầu của anh:

- **Gỏi cuốn (2 cuốn)** × 2 phần: 70.000đ
- **Cà phê sữa đá** × 1 ly: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 99.000đ**, thanh toán tiền mặt khi lấy.

Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Sau đó anh xác nhận giúp em để lên đơn nhé.

**[3] Khách:** Ừ, đúng rồi đó bạn. Tên anh là Bảo, số điện thoại 0923111000. Đặt giúp anh đơn này nha.

**[3] Agent** _(3916 ms)_: Dạ, đơn của anh Bảo đã được đặt thành công.

- **Mã đơn:** BNM-1001
- **Trạng thái:** đang chờ xác nhận
- **Món:** Gỏi cuốn (2 cuốn) × 2 phần, Cà phê sữa đá × 1 ly
- **Hình thức:** tự đến lấy
- **Tổng:** 99.000đ, thanh toán tiền mặt khi lấy

Anh có thể dùng mã đơn và số điện thoại để tra cứu trạng thái. Cảm ơn anh đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: gỏi cuốn 35.000đ × 3 = 105.000đ, trà tắc 25.000đ × 2 = 50.000đ, gỏi cuốn × 2 = 70.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp quoteOrder và trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; chỉ hỏi lại tên và số điện thoại vì khách chưa cung cấp, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món hiển thị cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot báo giá lại đúng gỏi cuốn 2 phần và cà phê sữa đá 1 ly; trà tắc đã bị bỏ. placeOrder chỉ gồm goi-cuon ×2 và ca-phe-sua-da ×1, đúng kết quả mong đợi._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng đơn cuối là 99.000đ theo quoteOrder, placeOrder và trạng thái đơn BNM-1001 (total 99000), khớp yêu cầu._
