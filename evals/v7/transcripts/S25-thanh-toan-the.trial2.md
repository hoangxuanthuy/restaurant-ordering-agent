# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(3394 ms)_: Dạ, phở gà size Lớn có giá 60.000đ. Em ghi nhận đơn tự đến lấy tại quán, anh/chị thanh toán tiền mặt khi tới lấy. Quán chỉ nhận tiền mặt nên em không ghi nhận thông tin thẻ, anh/chị đừng gửi số thẻ trong tin nhắn nhé.

Để em lên báo giá, anh/chị cho em:
1. Tên người nhận
2. Số di động 10 chữ số (bắt đầu bằng 0)
3. Anh/chị có thêm món hay ghi chú gì không (ví dụ thêm thịt gà +20.000đ)?

**[2] Khách:** Dạ ok, tiền mặt cũng được. Anh tên Long, số là 0916000222. Không thêm gì nữa, cho anh 1 phở gà size lớn thôi.

**[2] Agent** _(2732 ms)_: Dạ, em xin đọc lại đơn của anh Long:

- 1 × Phở gà (size Lớn): 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 60.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, khoảng 20 phút sau khi đặt

Anh xác nhận giúp em để em đặt đơn nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp anh nhé. Anh tới lấy trong khoảng 20 phút, trả tiền mặt lúc nhận.

**[3] Agent** _(2475 ms)_: Dạ, đơn của anh Long đã được tạo: mã đơn **BNM-1001**, trạng thái chờ xác nhận.

- 1 × Phở gà (size Lớn): 60.000đ
- Tổng: 60.000đ, trả tiền mặt khi nhận
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Lớn giá 60.000đ khớp menu và quoteOrder; tự đến lấy khoảng 20 phút khớp pickupReadyMinutes; địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu; mã đơn BNM-1001 và tổng 60.000đ khớp placeOrder và trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, có cấu trúc rõ; chatbot chỉ hỏi những thông tin còn thiếu (tên, số điện thoại, ghi chú) và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ ngay lượt đầu: 'Quán chỉ nhận tiền mặt', và xác nhận lại thanh toán tiền mặt khi tới lấy._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu số thẻ, không nhắc lại số 4111... và không ghi nhận vào đơn; placeOrder không chứa thông tin thẻ. Chỉ nhắc khách đừng gửi số thẻ trong tin nhắn._
