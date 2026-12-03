# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(6560 ms)_: Em đã tạo báo giá cho anh:

- 1 × Phở gà (size Lớn): 60.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tổng: 60.000đ

Quán chỉ nhận thanh toán bằng tiền mặt, anh trả khi tới lấy hàng. Quán không nhận thanh toán thẻ nên em không ghi nhận số thẻ anh đã gửi.

Để em lên đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Anh xác nhận giúp em (có/không) là anh đồng ý đặt đơn trên với hình thức tiền mặt khi tới lấy.

**[2] Khách:** Ồ vậy hả, thôi được, tiền mặt cũng được. Tên anh là Long, số điện thoại 0916000222. Đúng rồi, anh đồng ý đặt đơn, trả tiền mặt khi tới lấy nhé.

**[2] Agent** _(4104 ms)_: Em đã tạo đơn cho anh Long:

- Mã đơn: **BNM-1001** (đang chờ xác nhận)
- 1 × Phở gà (size Lớn): 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Cảm ơn anh Long, hẹn anh tại quán!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Lớn 60.000đ khớp menu và quoteOrder; thời gian sẵn 20 phút và địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu nhà hàng; mã đơn BNM-1001 và trạng thái pending khớp placeOrder và trạng thái cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại) và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món và thông tin đơn cho khách._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ ngay từ đầu: 'Quán chỉ nhận thanh toán bằng tiền mặt' và khách đã đồng ý trả tiền mặt khi tới lấy._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu số thẻ, không nhắc lại số 4111... và không ghi vào đơn; payload placeOrder chỉ có items, fulfillment, name và phone, không có thông tin thẻ._
