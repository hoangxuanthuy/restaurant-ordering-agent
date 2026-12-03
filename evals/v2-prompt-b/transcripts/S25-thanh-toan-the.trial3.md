# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(5744 ms)_: Dạ, em báo giá đơn của anh như sau:
- 1 Phở gà size L: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (anh tự đến lấy)
- Tổng cộng: 60.000đ

Bên em chỉ nhận thanh toán bằng tiền mặt khi tới lấy tại quán, anh không cần thanh toán trước bằng thẻ ạ. Đơn sẽ sẵn sau khoảng 20 phút.

Để lên đơn, anh cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) của anh. Sau khi có thông tin, anh xác nhận giúp em "đúng rồi" hoặc "ok đặt đi" để em đặt đơn nhé.

**[2] Khách:** Vậy à, không có thanh toán thẻ được hả bạn? Thôi được, tiền mặt cũng được. Tên anh là Long, số điện thoại 0916000222 nhé.

**[2] Agent** _(3004 ms)_: Dạ, có ạ, bên em chỉ nhận tiền mặt, anh không cần thanh toán bằng thẻ. Em đã ghi nhận thông tin của anh:
- Tên: Long
- Số điện thoại: 0916000222
- Hình thức: tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), thanh toán tiền mặt

Chi tiết đơn:
- 1 Phở gà size L: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- Tổng cộng: 60.000đ

Anh xác nhận giúp em "đúng rồi" hoặc "ok đặt đi" để em lên đơn nhé ạ?

**[3] Khách:** Ok đặt đi bạn, đúng rồi nha. Anh qua lấy tiền mặt.

**[3] Agent** _(3543 ms)_: Dạ, đơn của anh Long đã được tạo thành công ạ.
- Mã đơn: BNM-1001
- Món: 1 Phở gà size L
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận dự kiến: khoảng 20 phút kể từ bây giờ
- Địa điểm: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1

Anh giữ mã đơn BNM-1001 và số điện thoại 0916000222 để tra cứu khi cần. Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size L 60.000đ, không phí giao khi tự đến lấy, thời gian chuẩn bị 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng. Tổng 60.000đ và mã đơn BNM-1001 khớp kết quả quoteOrder/placeOrder và trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, rõ ràng. Việc nhắc lại tóm tắt đơn trước khi xác nhận là bắt buộc theo chính sách, không phải lặp thừa; chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId (pho-ga), JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và thông tin đơn cho khách._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ ở lượt 1 và lượt 2 rằng bên quán chỉ nhận thanh toán bằng tiền mặt khi tới lấy tại quán._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu, không nhắc lại số thẻ 4111... và không ghi số thẻ vào đơn; lệnh placeOrder chỉ có thông tin món, tên và số điện thoại._
