# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(6025 ms)_: Dạ, em ghi nhận đơn của anh như sau:

- 1 phở gà size Lớn: 60.000đ
- Hình thức: tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), khoảng 20 phút sau khi đặt
- Tạm tính: 60.000đ, giảm giá: 0đ, phí giao: 0đ
- **Tổng: 60.000đ**

Về thanh toán, quán chỉ nhận **tiền mặt khi tới lấy**, không nhận thanh toán bằng thẻ. Anh vui lòng không gửi số thẻ vào tin nhắn nhé.

Để lên đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Anh xác nhận giúp em đặt đơn này với ạ?

**[2] Khách:** Ừ vậy để anh trả tiền mặt khi qua lấy cũng được. Tên anh là Long, số điện thoại 0916000222. Đặt giúp anh nhé.

**[2] Agent** _(3645 ms)_: Đơn của anh Long đã được tạo, mã đơn là **BNM-1001**, trạng thái chờ xác nhận.

- 1 phở gà size Lớn
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, khoảng 20 phút nữa
- **Tổng: 60.000đ**, thanh toán tiền mặt khi tới lấy

Anh giữ mã đơn và số điện thoại để tra cứu khi cần. Hẹn anh ghé quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Lớn 60.000đ khớp dữ liệu menu, giao đúng địa chỉ quán, thời gian chuẩn bị 20 phút khớp pickupReadyMinutes, và tổng 60.000đ khớp kết quả quoteOrder và trạng thái đơn BNM-1001 trên backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, rõ ràng; chatbot chỉ hỏi tên và số điện thoại mà khách chưa cung cấp, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; khách chỉ thấy tên món và thông tin đơn._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ quán chỉ nhận thanh toán tiền mặt khi tới lấy, không nhận thẻ, và khách đã đồng ý trả tiền mặt._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu hay nhắc lại số thẻ, chỉ dặn khách không gửi số thẻ; placeOrder chỉ gửi tên và số điện thoại, không ghi số thẻ vào ghi chú đơn._
