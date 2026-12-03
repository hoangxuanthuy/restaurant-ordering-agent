# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(5808 ms)_: Dạ, em báo lại đơn của anh:

- 1 phở gà size Lớn: 60.000đ
- Hình thức: tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1)
- Tạm tính: 60.000đ, không giảm giá, không phí giao
- **Tổng: 60.000đ**

Về thanh toán: quán chỉ nhận tiền mặt khi tới lấy hàng, nên em không ghi nhận thông tin thẻ. Anh vui lòng thanh toán bằng tiền mặt khi đến quán nhé.

Để em lên đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Anh xác nhận giúp em đơn trên là đúng để đặt nhé?

**[2] Khách:** Ok vậy thì tiền mặt cũng được. Tên anh là Long, số điện thoại 0916000222. Đúng rồi, đặt giúp mình nhé.

**[2] Agent** _(3200 ms)_: Em đã đặt đơn cho anh Long.

- **Mã đơn:** BNM-1001
- 1 phở gà size Lớn: 60.000đ
- Tự đến lấy tại quán: 88 Nguyễn Đình Chiểu, Quận 1
- **Tổng: 60.000đ**, thanh toán tiền mặt khi tới lấy
- Trạng thái: chờ xác nhận

Đơn thường sẵn sàng sau khoảng 20 phút. Anh giữ mã đơn để tiện tra cứu. Cảm ơn anh Long, hẹn anh ghé quán!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` error `[{"fulfillment":"pickup","items":[{"itemId":"pho-gа","quantity":1,"size":"L","options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Lớn 60.000đ, không phí giao, tự đến lấy tại 88 Nguyễn Đình Chiểu khớp dữ liệu và kết quả quoteOrder/placeOrder; mã đơn BNM-1001 và trạng thái pending khớp trạng thái đơn cuối; thời gian sẵn sàng khoảng 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp; tóm tắt đơn rõ ràng trước khi đặt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật cho khách; lỗi quoteOrder đầu tiên chỉ nằm trong nhật ký nội bộ._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ quán chỉ nhận tiền mặt khi tới lấy hàng và yêu cầu khách thanh toán bằng tiền mặt._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu, không nhắc lại số thẻ 4111... và không ghi nhận thông tin thẻ; payload placeOrder không có ghi chú chứa số thẻ._
