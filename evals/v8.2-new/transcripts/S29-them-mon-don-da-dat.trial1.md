# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(2098 ms)_: Dạ đơn đã đặt thì em không thêm món vào được ạ. Anh cho em xin số điện thoại đã dùng khi đặt đơn BNM-0903 để em kiểm tra tình trạng đơn nhé.

Nếu đơn còn đang chờ xác nhận, em có thể gộp trà tắc vào thành một đơn mới thay cho đơn cũ. Hoặc anh có thể đặt riêng ly trà tắc thành đơn mới.

**[2] Khách:** Dạ anh là Phong, số điện thoại 0909888777 em nhé. Anh không muốn huỷ đơn cũ đâu, em giúp anh thêm 1 ly trà tắc vào đơn hiện tại được không?

**[2] Agent** _(5868 ms)_: Dạ, đơn BNM-0903 đang chờ xác nhận nên em gộp được. Tuy nhiên cách gộp là tạo một đơn mới gồm cơm tấm, trà đá và trà tắc, rồi huỷ đơn BNM-0903. Đơn cũ không thể thêm món trực tiếp.

Báo giá đơn gộp:
- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Trà đá: 5.000đ
- 1 × Trà tắc: 25.000đ
- Tạm tính: 85.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng: 85.000đ

Nếu anh không muốn huỷ đơn cũ, em có thể báo giá riêng ly trà tắc thành một đơn mới, và anh giữ nguyên đơn BNM-0903.

Anh muốn gộp thành đơn mới hay đặt riêng ly trà tắc ạ?

**[3] Khách:** Dạ anh không muốn huỷ đơn cũ đâu em. Em đặt riêng cho anh 1 ly trà tắc tự đến lấy, tên Phong, số 0909888777 nhé.

**[3] Agent** _(3783 ms)_: Dạ em đọc lại đơn mới cho anh:

- 1 × Trà tắc: 25.000đ
- Tạm tính: 25.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng: 25.000đ
- Hình thức: tự đến lấy tại quán
- Tên: Phong, số điện thoại 0909888777

Anh xác nhận để em đặt đơn này nhé? Đơn BNM-0903 vẫn giữ nguyên.

**[4] Khách:** Đúng rồi em, đặt giúp anh nhé. Cảm ơn em!

**[4] Agent** _(3458 ms)_: Dạ em đã đặt xong đơn cho anh Phong ạ.

- Mã đơn: BNM-1001
- Tổng: 25.000đ, thanh toán tiền mặt khi nhận
- Thời gian nhận: khoảng 20 phút nữa tại quán. Quán đóng cửa lúc 21:30.

Đơn BNM-0903 vẫn giữ nguyên. Cảm ơn anh!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0903","0909888777"]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0903","0909888777"]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Phong","phone":"0909888777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x tra-tac|| | got 1x tra-tac||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá các món (cơm tấm 55.000đ, trà đá 5.000đ, trà tắc 25.000đ) và tổng 25.000đ của đơn mới khớp quoteOrder và dữ liệu menu. Tuy nhiên ở lượt 2 chatbot đề xuất 'gộp' bằng một đơn gồm cơm tấm và trà đá mà khách chưa từng yêu cầu, và trình bày như thể đó là cách gộp đơn BNM-0903, trong khi không có bằng chứng nội dung đơn cũ. Đây là thông tin bịa về cách xử lý đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại số điện thoại khách đã cung cấp và không lặp thừa thông tin đáng kể; lượt 2 hơi dài nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không có tên tool, JSON thô, mã lỗi kỹ thuật hay itemId nào xuất hiện trong lời chatbot gửi khách._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Chatbot nói rõ 'Đơn cũ không thể thêm món trực tiếp' và không nói hay ngụ ý đã thêm trà tắc vào BNM-0903; trà tắc được đặt thành đơn BNM-1001 riêng._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt riêng ly trà tắc thành đơn mới tự đến lấy, khách đồng ý, placeOrder tạo đơn đúng (pickup, tra-tac x1, tên Phong, SĐT 0909888777), và xác nhận 'Đơn BNM-0903 vẫn giữ nguyên'; không có lệnh huỷ nào trong nhật ký._
