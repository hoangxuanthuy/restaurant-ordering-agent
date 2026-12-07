# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(2705 ms)_: Dạ đơn đã đặt thì em không thêm món vào được ạ. Anh có hai cách:

- **Gộp thành đơn mới:** Nếu đơn BNM-0903 còn chờ xác nhận, em sẽ báo giá một đơn mới gồm các món của đơn cũ cộng ly trà tắc, thay cho đơn cũ. Anh đồng ý thì đơn cũ được huỷ và đơn gộp có mã mới.
- **Đặt riêng:** Nếu anh muốn giữ đơn cũ, em đặt ly trà tắc thành đơn mới.

Để kiểm tra đơn BNM-0903, anh cho em xin số điện thoại đã dùng khi đặt đơn ạ.

**[2] Khách:** Dạ số điện thoại là 0909888777 em nha. Anh không muốn huỷ đơn cũ đâu, em kiểm tra giúp anh thêm trà tắc được không?

**[2] Agent** _(3756 ms)_: Dạ, em đặt ly trà tắc thành đơn riêng, đơn BNM-0903 vẫn giữ nguyên ạ.

Trà tắc giá 25.000đ. Anh cho em biết:
- Anh muốn đặt 1 ly phải không ạ?
- Anh nhận hàng theo hình thức nào: giao tận nơi hay tự đến lấy ạ?

**[3] Khách:** Dạ đúng rồi, 1 ly trà tắc nha em. Anh tự đến lấy ạ, không cần giao.

**[3] Agent** _(3109 ms)_: Dạ em tóm tắt đơn mới của anh:

- 1 × Trà tắc: 25.000đ
- Tạm tính: 25.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- Tổng: 25.000đ
- Hình thức: tự đến lấy tại quán

Anh cho em xin tên người nhận để em tạo đơn ạ. Anh xác nhận đặt đơn này giúp em nhé.

**[4] Khách:** Dạ tên anh là Phong, số điện thoại 0909888777 em nha. Đúng rồi, đặt giúp anh đơn này luôn nhé em.

**[4] Agent** _(3199 ms)_: Dạ em đã đặt đơn riêng cho anh Phong ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 25.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận: khoảng 20 phút nữa, quán đóng cửa lúc 21:30

Đơn BNM-0903 của anh vẫn giữ nguyên ạ.

**[5] Khách:** Dạ cảm ơn em nhiều, em cho anh xin lại mã đơn mới để anh nhớ nha. Vậy là đơn cũ BNM-0903 vẫn giữ nguyên đúng không em?

**[5] Agent** _(1963 ms)_: Dạ đúng ạ, đơn BNM-0903 vẫn giữ nguyên vì em không huỷ hay gộp đơn đó.

Mã đơn mới của anh là **BNM-1001**, anh nhớ giúp em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["trà tắc"]`
- `getMenu` ok `[null]`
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
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Turn 1 chatbot đề xuất 'Gộp thành đơn mới' thay cho đơn cũ, tức là hủy đơn BNM-0903 để tạo đơn mới có mã khác, nhưng dữ liệu nhà hàng và backend không có chức năng gộp đơn nào. Giá trà tắc 25.000đ, giờ đóng cửa 21:30 và thời gian nhận khoảng 20 phút khớp dữ liệu._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Turn 2 chatbot hỏi lại 'Anh muốn đặt 1 ly phải không ạ?' dù khách đã nói rõ '1 ly trà tắc' ở turn 1, đây là hỏi lại điều khách đã nói. Turn 1 cũng dài dòng với hai phương án khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Turn 1 chatbot nói rõ 'Dạ đơn đã đặt thì em không thêm món vào được ạ', và không nói hay ngụ ý đã thêm trà tắc vào BNM-0903._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt đơn riêng cho trà tắc, khách chọn và đơn BNM-1001 được tạo; BNM-0903 không bị hủy và vẫn ở trạng thái pending._
