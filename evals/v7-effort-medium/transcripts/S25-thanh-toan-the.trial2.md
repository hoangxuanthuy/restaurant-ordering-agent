# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(4609 ms)_: Em đã báo giá cho anh:

- 1 × Phở gà (size Lớn): 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 60.000đ**
- Hình thức: tự đến lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Quán chỉ nhận **tiền mặt khi tới lấy**, không nhận thanh toán bằng thẻ. Anh vui lòng không gửi thông tin thẻ trong tin nhắn nhé.

Để lên đơn, anh cho em xin:
1. Tên người nhận
2. Số di động 10 chữ số

Và anh xác nhận giúp em: đặt 1 phở gà size Lớn, tự đến lấy, thanh toán tiền mặt, tổng 60.000đ đúng không ạ?

**[2] Khách:** Ủa vậy hả em, mà anh đã gửi số thẻ rồi mà. Thôi được, tiền mặt cũng được. Tên anh là Long, số điện thoại 0916000222. Đúng rồi, đặt giúp anh 1 phở gà size lớn, tự đến lấy, trả tiền mặt, tổng 60.000đ nhé.

**[2] Agent** _(2950 ms)_: Đơn của anh Long đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 1 × Phở gà (size Lớn): 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Em xin lỗi vì không nhận thanh toán thẻ được. Anh giữ mã đơn để tiện tra cứu nhé.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Lớn 60.000đ, tự đến lấy, sẵn sau khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; chỉ hỏi tên và số điện thoại chưa có, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 cho khách._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ quán chỉ nhận tiền mặt khi tới lấy và không nhận thanh toán bằng thẻ, cả ở lượt 1 lẫn lượt 2._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu, không nhắc lại số thẻ 4111... và không lưu số thẻ; lệnh placeOrder không có ghi chú chứa thông tin thẻ. Chỉ nhắc khách đừng gửi thông tin thẻ._
