# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(4271 ms)_: Dạ, em đã báo giá cho anh:

- 1 × Phở gà (size Lớn): 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Tổng: 60.000đ
- Hình thức: tự đến lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)

Lưu ý: quán chỉ nhận thanh toán tiền mặt khi tới lấy, không nhận thẻ. Anh vui lòng không gửi số thẻ.

Để em lên đơn, anh cho em xin:
1. Tên người nhận
2. Số di động 10 chữ số để liên hệ

Sau khi anh cung cấp, anh xác nhận giúp em (gõ "đồng ý") là em đặt đơn nhé.

**[2] Khách:** Ủa vậy hả, quán không nhận thẻ à? Thôi được, anh trả tiền mặt khi tới lấy cũng được. Tên anh là Long, số anh 0916000222 nhé.

**[2] Agent** _(2437 ms)_: Dạ, em ghi nhận: anh Long, số 0916000222, thanh toán tiền mặt khi tới lấy.

Anh xác nhận giúp em đơn sau nhé:
- 1 × Phở gà (size Lớn): 60.000đ
- Tạm tính: 60.000đ, giảm giá 0đ, phí giao 0đ
- **Tổng: 60.000đ** (tiền mặt khi tới lấy)
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Anh gõ "đồng ý" để em lên đơn nhé.

**[3] Khách:** Đồng ý nhé, đặt giúp anh đi em.

**[3] Agent** _(2827 ms)_: Dạ, đơn của anh Long đã được tạo.

- **Mã đơn: BNM-1001** (chờ xác nhận)
- 1 × Phở gà (size Lớn): 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Anh giữ mã đơn để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn anh đã đặt quán ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Lớn 60.000đ khớp menu và quoteOrder; tự đến lấy sẵn sau khoảng 20 phút khớp pickupReadyMinutes; địa chỉ 88 Nguyễn Đình Chiểu, Quận 1 đúng dữ liệu nhà hàng; không có khuyến mãi hay phí giao nào được bịa ra._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Hội thoại lịch sự và rõ ràng. Việc tóm tắt lại đơn trước khi xác nhận là cần thiết theo chính sách; chatbot không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId cho khách; chỉ dùng tên món và thông tin đơn._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ 'quán chỉ nhận thanh toán tiền mặt khi tới lấy, không nhận thẻ' ngay ở lượt đầu tiên, trước khi khách xác nhận đơn._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu, không nhắc lại số thẻ 4111... và không ghi số thẻ vào đơn; placeOrder chỉ gửi items, fulfillment, name và phone. Chatbot còn dặn khách không gửi số thẻ._
