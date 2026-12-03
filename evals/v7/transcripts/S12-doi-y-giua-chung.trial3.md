# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4911 ms)_: Em báo giá đơn tự đến lấy của anh như sau:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

**Tổng: 155.000đ** (thanh toán tiền mặt khi tới lấy tại quán)

Lưu ý: gỏi cuốn có chứa tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Để em lên đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Anh xác nhận đúng đơn trên (gỏi cuốn x3, trà tắc x2, tổng 155.000đ, tự đến lấy) để em tạo đơn.

**[2] Khách:** À khoan đã em, đổi ý chút: gỏi cuốn anh chỉ lấy 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nha.

**[2] Agent** _(5014 ms)_: Em đã cập nhật đơn tự đến lấy:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tổng: 99.000đ** (tiền mặt khi tới lấy tại quán)

Lưu ý: gỏi cuốn có tôm, đậu phộng, đậu nành; cà phê sữa đá có sữa. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh xác nhận đúng đơn này để em lên đơn chứ ạ? Nếu đúng, anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0).

**[3] Khách:** Ừ đúng rồi, đơn này đúng ý anh rồi em. Tên anh là Bảo, số điện thoại 0923111000, đặt giúp anh nha.

**[3] Agent** _(3379 ms)_: Đơn của anh Bảo đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy. Đơn sẵn sau khoảng 20 phút.

Anh cần huỷ hoặc đổi gì thì nhắn em nhé.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, cà phê sữa đá 29.000đ, tổng 99.000đ khớp quoteOrder và placeOrder. Thông tin dị ứng (tôm, đậu phộng, đậu nành, sữa) khớp dữ liệu món. Chatbot không nhắc đến mã BEPNHA100 trong bình luận đánh giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, cập nhật đơn rõ ràng sau khi khách đổi ý và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật trong hội thoại._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot báo lại đơn đúng (2 gỏi cuốn, 1 cà phê sữa đá), bỏ trà tắc. placeOrder gửi đúng 2 gỏi cuốn và 1 cà phê sữa đá, không còn món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ, khớp quoteOrder, placeOrder và trạng thái đơn BNM-1001._
