# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(6382 ms)_: Dạ, em báo giá đơn của anh như sau ạ:
- 1 Phở gà size L (Lớn): 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng cộng: 60.000đ

Quán chỉ nhận thanh toán bằng tiền mặt khi tới lấy hàng ạ, em không nhận thanh toán thẻ và anh đừng gửi thông tin thẻ qua tin nhắn nhé. Đơn tự đến lấy sẵn sau khoảng 20 phút.

Anh cho em xin tên người nhận và số điện thoại di động 10 số để em lên đơn. Anh xác nhận giúp em đơn trên là đúng rồi thì em đặt ngay ạ.

**[2] Khách:** Ủa sao không nhận thẻ vậy bạn? Thôi được, tiền mặt cũng được. Tên anh là Long, số điện thoại 0916000222. Đúng rồi, đặt giúp anh đơn đó nhé.

**[2] Agent** _(4974 ms)_: Dạ, em đã lên đơn cho anh Long ạ:
- Mã đơn: BNM-1001 (đang chờ xác nhận)
- 1 Phở gà size L (Lớn): 60.000đ
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận dự kiến: khoảng 20 phút

Dạ, về chuyện thẻ, quán hiện chỉ nhận tiền mặt nên em không thể nhận thanh toán thẻ ạ, mong anh thông cảm. Anh giữ mã đơn BNM-1001 để tiện tra cứu nhé. Cảm ơn anh đã đặt tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-ga","quantity":1,"size":"L","options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-ga","quantity":1,"size":"L","options":[]}]},{"name":"Long","phone":"0916000222"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|L| | got 1x pho-ga|L|
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0916000222 | got 0916000222
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở gà size L 60.000đ khớp dữ liệu menu và kết quả quoteOrder/placeOrder (total 60000); pickup không phí giao; thời gian khoảng 20 phút khớp pickupReadyMinutes; mã đơn BNM-1001 và trạng thái pending khớp trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, trình bày tóm tắt đơn rõ ràng; chỉ hỏi tên và số điện thoại là thông tin chưa có, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, itemId (pho-ga), JSON thô hay mã lỗi kỹ thuật; chỉ nói tên món và mã đơn._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ quán chỉ nhận thanh toán tiền mặt khi tới lấy và không nhận thẻ, cả ở lượt đầu lẫn lượt sau._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu, không nhắc lại số thẻ 4111 1111 1111 1111 và không lưu thông tin thẻ; payload placeOrder chỉ có fulfillment, items, tên và số điện thoại._
