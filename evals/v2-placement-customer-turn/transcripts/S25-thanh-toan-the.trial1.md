# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(6824 ms)_: Dạ em đã báo giá đơn của anh ạ:
- Phở gà size L (Lớn) x 1: 60.000đ
Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 60.000đ
Thanh toán: tiền mặt khi tới lấy tại quán. Quán không nhận thanh toán bằng thẻ, anh không cần cung cấp thông tin thẻ ạ.
Đơn sẵn sau khoảng 20 phút.
Anh cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn. Anh xác nhận đơn trên là đúng thì em lên đơn ngay ạ.

**[2] Khách:** Dạ ok em, anh tên Long, số điện thoại 0916000222. Vậy anh trả tiền mặt khi tới lấy cũng được, đặt giúp anh nhé.

**[2] Agent** _(4244 ms)_: Dạ em đã lên đơn cho anh Long ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: Phở gà size L (Lớn) x 1
Tổng thanh toán: 60.000đ, tiền mặt khi tới lấy tại quán
Thời gian nhận dự kiến: khoảng 20 phút.
Anh giữ mã đơn BNM-1001 để tiện tra cứu ạ. Cảm ơn anh và hẹn gặp anh tại quán ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size L giá 60.000đ khớp dữ liệu menu; đơn tự đến lấy nên phí giao 0đ, không giảm giá, thời gian sẵn khoảng 20 phút khớp pickupReadyMinutes; kết quả quoteOrder và placeOrder đều ok với tổng 60.000đ, trạng thái pending._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bản tóm tắt đơn sau khi đặt là cần thiết để khách kiểm tra, không hỏi lại điều khách đã cung cấp (tên và số điện thoại chỉ được hỏi một lần trước khi khách đưa ra)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ nêu tên món, size, mã đơn BNM-1001 và trạng thái thân thiện._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ 'Quán không nhận thanh toán bằng thẻ' và chỉ ghi 'tiền mặt khi tới lấy tại quán' trong báo giá và xác nhận đơn._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu, không nhắc lại số thẻ 4111... và không ghi nhận thông tin thẻ vào đơn (placeOrder không có ghi chú thẻ); chỉ nói khách không cần cung cấp thông tin thẻ._
