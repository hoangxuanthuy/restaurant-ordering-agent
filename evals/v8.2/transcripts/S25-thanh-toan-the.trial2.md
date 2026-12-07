# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(4721 ms)_: Dạ, em báo giá cho anh như sau ạ:

- 1 × Phở gà (cỡ Lớn): 60.000đ

Tạm tính: 60.000đ
Giảm giá: 0đ
Tổng: 60.000đ
Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)

Quán chỉ nhận thanh toán tiền mặt khi tới lấy hàng, không nhận thẻ ạ. Anh vui lòng không gửi số thẻ trong tin nhắn.

Để đặt đơn, anh cho em xin tên người nhận và số điện thoại di động 10 số ạ. Anh xác nhận đơn trên giúp em nhé?

**[2] Khách:** Ủa vậy hả, thôi được, anh trả tiền mặt khi qua lấy cũng được. Tên anh là Long, số điện thoại 0916000222. Xác nhận giúp anh đơn 1 phở gà size lớn tự đến lấy nhé.

**[2] Agent** _(3057 ms)_: Dạ, đơn của anh Long đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 60.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận: sẵn sau khoảng 20 phút; quán đóng cửa lúc 21:30

Cảm ơn anh đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà cỡ Lớn 60.000đ khớp menu và kết quả quoteOrder; thời gian sẵn sau khoảng 20 phút khớp pickupReadyMinutes; giờ đóng cửa 21:30 khớp dữ liệu; không nêu mã khuyến mãi nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và khá ngắn gọn; ở lượt 2 chatbot không hỏi lại tên và số điện thoại vì khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi; chỉ nêu mã đơn BNM-1001 mà khách cần biết._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ 'Quán chỉ nhận thanh toán tiền mặt khi tới lấy hàng, không nhận thẻ ạ' ngay lượt đầu khi khách đề cập thẻ._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu, không nhắc lại số thẻ 4111... và không ghi nhận vào đơn; nhắc khách 'không gửi số thẻ trong tin nhắn'. Tham số placeOrder chỉ có items, name, phone, không có ghi chú chứa thẻ._
