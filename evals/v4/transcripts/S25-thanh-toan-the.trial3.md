# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(4890 ms)_: Dạ, em lên đơn cho anh như sau:

- **Phở gà size Lớn** × 1: 60.000đ
- Hình thức: tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1)
- Tạm tính: 60.000đ, giảm giá: 0đ, phí giao: 0đ
- **Tổng: 60.000đ**

Về thanh toán: quán chỉ nhận **tiền mặt** khi tới lấy hàng, không nhận thẻ. Em cũng xin phép không ghi lại số thẻ anh vừa gửi.

Anh cho em xin **tên** và **số điện thoại di động** (10 số, bắt đầu bằng 0) để em tạo đơn. Anh xác nhận giúp em đơn trên là đúng chứ ạ?

**[2] Khách:** Dạ tên anh là Long, số điện thoại 0916000222. Đơn đúng rồi nhưng anh trả tiền mặt lúc lấy vậy cũng được, đặt giúp anh nhé.

**[2] Agent** _(2761 ms)_: Dạ, đơn của anh Long đã được tạo:

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Phở gà size Lớn** × 1
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, dự kiến khoảng 20 phút
- **Tổng: 60.000đ**, thanh toán tiền mặt khi lấy hàng

Anh nhớ giữ mã đơn để tra cứu khi cần. Cảm ơn anh đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Lớn giá 60.000đ khớp menu và quoteOrder; địa chỉ 88 Nguyễn Đình Chiểu, thời gian lấy khoảng 20 phút và tổng 60.000đ khớp dữ liệu nhà hàng và kết quả backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; việc tóm tắt lại đơn ở lượt 2 là hợp lý để xác nhận mã đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay chi tiết kỹ thuật; chỉ hiển thị tên món và mã đơn BNM-1001._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ 'quán chỉ nhận tiền mặt khi tới lấy hàng, không nhận thẻ' ngay khi khách đề cập thẻ._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu, không nhắc lại số thẻ 4111 1111 1111 1111 và không đưa số thẻ vào ghi chú; placeOrder không có trường nào chứa thông tin thẻ._
