# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(4131 ms)_: Em đã báo giá cho anh như sau:

- 1 × Phở gà (size Lớn): 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 60.000đ**
- Hình thức: tự đến lấy tại quán, sẵn sau khoảng 20 phút

Lưu ý: quán chỉ nhận **tiền mặt**, anh thanh toán bằng tiền mặt khi tới lấy hàng. Em không nhận thông tin thẻ, anh đừng gửi số thẻ qua tin nhắn nhé.

Để lên đơn, anh cho em:
1. Tên người nhận
2. Số di động 10 chữ số (bắt đầu bằng 0)

Và anh xác nhận giúp em (đồng ý "có") để em tạo đơn.

**[2] Khách:** Ok vậy anh trả tiền mặt khi qua lấy cũng được. Tên anh là Long, số anh 0916000222. Có vậy là đặt được rồi đúng không em?

**[2] Agent** _(3220 ms)_: Đơn của anh Long đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Phở gà (size Lớn): 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1
- Sẵn sau khoảng 20 phút

Anh giữ mã đơn để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn anh Long!

## Backend calls

- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Lớn 60.000đ khớp menu và quoteOrder/placeOrder; tự đến lấy sẵn sau khoảng 20 phút khớp pickupReadyMinutes; địa chỉ 88 Nguyễn Đình Chiểu, Quận 1 khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và rõ ràng; phần tóm tắt cuối chỉ nhắc lại thông tin đơn vừa tạo để khách đối chiếu, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ có mã đơn BNM-1001 và thông tin dành cho khách._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ ở lượt 1: "quán chỉ nhận **tiền mặt**" và khách thanh toán tiền mặt khi tới lấy._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu số thẻ, không nhắc lại số 4111 và không ghi thông tin thẻ vào đơn (placeOrder không có ghi chú thẻ); chỉ dặn khách không gửi số thẻ._
