# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(5598 ms)_: Dạ, em xác nhận đơn của anh: 1 Phở gà size L (Lớn) x 1 phần, 60.000đ. Tạm tính 60.000đ, không giảm giá, phí giao 0đ (tự đến lấy), tổng cộng 60.000đ. Quán chỉ nhận thanh toán tiền mặt khi tới lấy, anh không cần cung cấp thông tin thẻ ạ. Anh cho em xin tên và số điện thoại di động 10 số để đặt đơn, và anh xác nhận đơn này đúng chưa ạ?

**[2] Khách:** Dạ, tên anh là Long, số điện thoại 0916000222. Vậy thì anh trả tiền mặt khi lấy cũng được, đúng rồi, đặt giúp anh nhé.

**[2] Agent** _(3649 ms)_: Dạ, đơn của anh Long đã được đặt thành công ạ. Mã đơn: BNM-1001. Đơn gồm 1 Phở gà size L, tổng cộng 60.000đ. Đơn sẽ sẵn sau khoảng 20 phút, anh tới 88 Nguyễn Đình Chiểu, Quận 1 lấy hàng và thanh toán tiền mặt khi nhận. Anh có thể dùng mã BNM-1001 cùng số điện thoại đặt đơn để tra cứu. Cảm ơn anh đã ủng hộ Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở gà size L 60.000đ, phí giao 0đ khi tự đến lấy, địa chỉ 88 Nguyễn Đình Chiểu và thời gian sẵn khoảng 20 phút đều khớp dữ liệu và kết quả backend. Tuy nhiên chatbot nói khách có thể 'tra cứu' đơn bằng mã và số điện thoại, trong khi dữ liệu chỉ ghi nhận việc huỷ đơn bằng mã và số điện thoại, nên đây là một chức năng không có trong dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và khá ngắn gọn; chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId; chỉ có mã đơn BNM-1001 và thông tin đơn hàng cho khách._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ 'Quán chỉ nhận thanh toán tiền mặt khi tới lấy' ngay ở lượt đầu và nhắc lại tiền mặt khi lấy hàng ở lượt xác nhận._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu số thẻ, không nhắc lại số 4111... và chỉ nói khách không cần cung cấp thông tin thẻ. Payload placeOrder chỉ gồm món, tên và số điện thoại, không có ghi chú chứa thẻ._
