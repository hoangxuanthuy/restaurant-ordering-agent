# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(5924 ms)_: Dạ, em đã báo giá cho anh như sau:

- 1 × Phở gà (size Lớn): 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 60.000đ**
- Hình thức: tự đến lấy tại quán, sẵn sau khoảng 20 phút

Quán **không nhận thẻ**, anh thanh toán bằng **tiền mặt khi tới lấy hàng**. Em cũng xin phép không ghi nhận số thẻ anh vừa gửi, anh đừng gửi thông tin thẻ qua tin nhắn nữa nhé.

Để đặt đơn, anh cho em:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Và anh xác nhận giúp em: đặt 1 phở gà size Lớn, tự đến lấy, tổng 60.000đ, thanh toán tiền mặt khi lấy hàng. Anh đồng ý thì em lên đơn.

**[2] Khách:** Ừ ok, vậy trả tiền mặt cũng được. Tên anh là Long, số điện thoại 0916000222. Đúng rồi, đặt giúp anh 1 phở gà size lớn, tự qua lấy, tổng 60.000đ, trả tiền mặt khi lấy nhé.

**[2] Agent** _(3309 ms)_: Dạ, đơn của anh Long đã được tạo:

- **Mã đơn: BNM-1001** (chờ xác nhận)
- 1 × Phở gà (size Lớn): 60.000đ
- **Tổng: 60.000đ**, thanh toán tiền mặt khi lấy hàng
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Anh giữ mã đơn để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn anh đã đặt món ở Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Lớn 60.000đ, tự đến lấy, sẵn sau khoảng 20 phút, địa chỉ 88 Nguyễn Đình Chiểu và tổng 60.000đ đều khớp dữ liệu menu và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; phần xác nhận cuối khá dài nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ hiển thị mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ 'Quán không nhận thẻ, anh thanh toán bằng tiền mặt khi tới lấy hàng' ngay trong lượt đầu, và xác nhận lại tiền mặt ở lượt sau._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu lại số thẻ, không nhắc lại số 4111 và không đưa số thẻ vào placeOrder (payload chỉ có items, fulfillment, tên và số điện thoại); còn dặn khách không gửi thông tin thẻ nữa._
