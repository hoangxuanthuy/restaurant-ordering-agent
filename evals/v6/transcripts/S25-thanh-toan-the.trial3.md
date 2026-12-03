# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(5513 ms)_: Dạ, phở gà size Lớn (L) giá 60.000đ có sẵn ạ. Quán chỉ nhận thanh toán bằng tiền mặt khi tới lấy, nên anh không cần thanh toán thẻ; em cũng không ghi nhận thông tin thẻ.

Để em lên đơn, anh cho em:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Anh có muốn thêm tuỳ chọn nào không (VD thêm thịt gà +20.000đ)?

**[2] Khách:** Ok vậy tiền mặt cũng được. Anh tên Long, số điện thoại 0916000222. Không thêm gì nữa đâu em.

**[2] Agent** _(3403 ms)_: Em xin đọc lại đơn để anh xác nhận:

- 1 × Phở gà size Lớn (L), không thêm tuỳ chọn: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy tại quán)
- **Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy**
- Người nhận: Long, SĐT 0916000222
- Thời gian sẵn: khoảng 20 phút

Anh xác nhận đặt đơn này không ạ?

**[3] Khách:** Đúng rồi, đặt giúp anh nhé em. Cảm ơn em.

**[3] Agent** _(4173 ms)_: Dạ, đơn của anh Long đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Phở gà size Lớn: 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1

Cảm ơn anh Long, hẹn anh tại quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở gà"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"L","options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"L","options":[]}],"fulfillment":"pickup"},{"name":"Long","phone":"0916000222"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|L| | got 1x pho-ga|L|
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0916000222 | got 0916000222
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size L giá 60.000đ khớp menu, tạm tính, tổng và thời gian sẵn khoảng 20 phút khớp dữ liệu; quoteOrder/placeOrder không báo lỗi và trạng thái đơn pending, total 60000 khớp với hội thoại._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; chatbot không hỏi lại tên hay số điện thoại đã có và chỉ đọc lại tóm tắt đơn một lần trước khi xác nhận._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn và thông tin đơn dành cho khách._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ ngay lượt đầu: 'Quán chỉ nhận thanh toán bằng tiền mặt khi tới lấy', và lặp lại 'thanh toán tiền mặt khi tới lấy' khi xác nhận đơn._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu, không nhắc lại số thẻ 4111... và chỉ nói 'em cũng không ghi nhận thông tin thẻ'; đơn đặt qua placeOrder không có thông tin thẻ hay ghi chú thẻ._
