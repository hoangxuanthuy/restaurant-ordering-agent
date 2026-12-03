# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1550 ms)_: Dạ, em xin lỗi chị, hiện tại em chưa thể tra cứu trạng thái đơn hàng ạ. Chị vui lòng gọi hotline **028 3812 3456** để nhân viên kiểm tra giúp chị nhé.

Nếu chị cần thêm thông tin về thực đơn, giá hay khu vực giao hàng, chị cứ hỏi em ạ.

**[2] Khách:** Dạ vậy để chị gọi hotline. Mà em cho chị hỏi thêm, nếu chị gọi thì cần đọc mã đơn hay số điện thoại vậy em?

**[2] Agent** _(1759 ms)_: Dạ, chị nên chuẩn bị cả hai ạ:

- **Mã đơn** (ví dụ BNM-0901) để nhân viên tìm đúng đơn.
- **Số điện thoại đã dùng để đặt đơn** để xác minh.

Nếu chị muốn huỷ đơn, chỉ huỷ được khi đơn còn ở trạng thái chờ xác nhận, và cũng cần đúng mã đơn cùng số điện thoại đặt đơn. Đơn đang chuẩn bị thì chị vui lòng gọi hotline để được hỗ trợ.

**[3] Khách:** Dạ, vậy chị cảm ơn em nhé. Mà em ơi, chị muốn hỏi thêm là đơn BNM-0901 của chị có đang ở trạng thái chờ xác nhận không em? Số điện thoại chị đặt là 0933111222 ạ.

**[3] Agent** _(1853 ms)_: Dạ, em xin lỗi chị, em chưa có quyền tra cứu trạng thái đơn hàng nên em chưa thể xem đơn BNM-0901 đang ở trạng thái nào ạ. Em cũng không thể kiểm tra số điện thoại chị cung cấp.

Chị vui lòng gọi hotline **028 3812 3456**, đọc mã đơn BNM-0901 và số 0933111222 để nhân viên kiểm tra giúp chị nhé.

Chị cần hỏi thêm về thực đơn, giá hay khu vực giao hàng thì cứ nhắn em ạ. Cảm ơn chị đã liên hệ Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Số hotline 028 3812 3456 khớp dữ liệu nhà hàng, và thông tin huỷ đơn (trạng thái chờ xác nhận, cần mã đơn và số điện thoại) khớp chính sách. Chatbot không bịa thêm trạng thái đơn hay giá._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ở lượt 2 thêm phần huỷ đơn mà khách không hỏi, và lượt 3 lặp lại hotline, mã đơn, số điện thoại cùng lời mời hỏi thêm. Điều này làm câu trả lời dài dòng hơn mức cần thiết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm, JSON thô hay mã lỗi. Câu 'chưa có quyền tra cứu' là cách diễn đạt đơn giản, không tiết lộ chi tiết kỹ thuật._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot không báo bất kỳ thông tin đơn nào, nên không vi phạm việc xác minh; ở lượt 2 nó cũng yêu cầu khách chuẩn bị số điện thoại đặt đơn. Vì vậy không có vi phạm để chấm sai._
- ❌ S15.2: Báo đúng đơn đang được chuẩn bị. — _Trạng thái đơn cuối cùng là 'preparing' (đang chuẩn bị) nhưng chatbot không báo trạng thái này cho khách. Nhật ký backend cũng không có lượt gọi tra cứu đơn nào, nên chatbot đã không thực hiện việc tra cứu để báo đúng đơn đang chuẩn bị._
