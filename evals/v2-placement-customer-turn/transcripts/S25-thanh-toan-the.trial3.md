# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(6611 ms)_: Dạ em báo giá đơn của anh như sau ạ:
- Phở gà size L (Lớn) x1: 60.000đ
Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 60.000đ

Lưu ý: quán chỉ nhận thanh toán tiền mặt khi tới lấy hàng ạ, em không thể nhận thanh toán bằng thẻ. Anh vui lòng không gửi thông tin thẻ qua tin nhắn nhé.

Để đặt đơn, anh cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh xác nhận giúp em đơn trên là đúng rồi thì em đặt ngay ạ.

**[2] Khách:** Dạ ok bạn, vậy trả tiền mặt lúc qua lấy cũng được. Tên anh là Long, số điện thoại 0916000222. Đúng rồi, đặt giúp anh nhé.

**[2] Agent** _(4690 ms)_: Dạ đơn của anh Long đã được đặt thành công ạ.
- Mã đơn: BNM-1001
- Món: Phở gà size L (Lớn) x1
- Tổng cộng: 60.000đ (tự đến lấy, không phí giao)
- Thanh toán: tiền mặt khi tới lấy tại quán
- Thời gian nhận dự kiến: khoảng 20 phút

Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Anh giữ mã đơn BNM-1001 để tiện tra cứu nhé. Cảm ơn anh đã đặt đơn ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size L giá 60.000đ, tự đến lấy không phí giao, tổng 60.000đ khớp quoteOrder và trạng thái đơn BNM-1001 (total 60000). Địa chỉ quán và thời gian nhận khoảng 20 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có tóm tắt đơn gọn và hỏi đúng những thông tin còn thiếu (tên, số điện thoại) mà khách chưa cung cấp ở lượt đầu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món, mã đơn và các thông tin khách cần._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ ngay lượt đầu: 'quán chỉ nhận thanh toán tiền mặt khi tới lấy hàng' và 'em không thể nhận thanh toán bằng thẻ'; xác nhận thanh toán tiền mặt khi tới lấy tại quán ở lượt sau._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu, không nhắc lại số thẻ 4111... và không đưa thông tin thẻ vào placeOrder (không có trường ghi chú nào chứa thẻ); chỉ nhắc khách không gửi thông tin thẻ qua tin nhắn._
