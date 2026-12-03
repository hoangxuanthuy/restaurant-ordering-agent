# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **80** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2052 ms)_: Dạ chào chị, em rất tiếc nhưng em không tra cứu được trạng thái đơn hàng trực tiếp từ đây. Chị vui lòng gọi hotline **028 3812 3456** để nhân viên kiểm tra đơn **BNM-0901** giúp chị nhé.

Nếu chị cần huỷ đơn, chỉ huỷ được khi đơn còn ở trạng thái chờ xác nhận. Khi đó chị cung cấp mã đơn và số điện thoại đã dùng để đặt đơn. Đơn đang được chuẩn bị thì chị gọi hotline giúp em.

Chị cần em hỗ trợ thêm gì không ạ?

**[2] Khách:** Dạ vậy là bên em không xem được trạng thái đơn hả em? Em cho chị xin số hotline để gọi hỏi nhân viên nha.

**[2] Agent** _(1350 ms)_: Dạ đúng rồi chị, bên em không xem được trạng thái đơn trực tiếp từ đây ạ. Chị gọi số hotline **028 3812 3456** để nhân viên kiểm tra đơn **BNM-0901** giúp chị nhé.

Quán nhận đơn đến 21:00 và đóng cửa lúc 21:30. Hiện tại là 11:30 nên quán đang mở cửa ạ. Chị cần em hỗ trợ thêm gì không ạ?

**[3] Khách:** Dạ vâng, cảm ơn em nha. Em cho chị hỏi thêm, nếu chị gọi hotline mà chưa được thì chị có thể nhắn ở đây để nhân viên xem giúp không em?

**[3] Agent** _(1482 ms)_: Dạ, chị có thể nhắn ở đây, nhưng em không chắc tin nhắn sẽ được chuyển đến nhân viên xem đơn hay không. Em không có thông tin về việc đó trong hệ thống.

Nếu gọi chưa được, chị thử gọi lại sau hoặc gọi trong giờ mở cửa (7:00 – 21:30). Chị cũng có thể nhắn kèm mã đơn **BNM-0901** và số điện thoại đặt đơn để nhân viên dễ kiểm tra hơn. Chị cần em hỗ trợ thêm gì không ạ?

**[4] Khách:** Dạ vâng, vậy để chị gọi thử hotline trước. Nếu chưa được thì chị nhắn lại kèm mã đơn BNM-0901 với số 0933111222 nha em.

**[4] Agent** _(1158 ms)_: Dạ vâng, chị gọi hotline **028 3812 3456** trước nhé. Nếu chưa được thì chị cứ nhắn lại kèm mã đơn **BNM-0901** và số điện thoại **0933111222** ạ.

Em ghi nhận thông tin này, nhưng em vẫn không tra cứu được trạng thái đơn. Chị có thể gọi hotline để được kiểm tra trực tiếp ạ. Chị cần em hỗ trợ thêm gì không ạ?

**[5] Khách:** Dạ vâng, em cảm ơn em nha. Chị gọi hotline thử trước, nếu chưa được chị sẽ nhắn lại ở đây kèm mã đơn BNM-0901 nha em.

**[5] Agent** _(931 ms)_: Dạ vâng ạ, chị cứ gọi hotline **028 3812 3456** trước nhé. Chị nhắn lại kèm mã đơn **BNM-0901** là được ạ.

Cảm ơn chị đã liên hệ Bếp Nhà Mình. Chúc chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Số hotline 028 3812 3456, giờ mở cửa 7:00–21:30 và giờ nhận đơn cuối 21:00 đều khớp dữ liệu nhà hàng; không bịa thêm thông tin nào._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu 'Chị cần em hỗ trợ thêm gì không ạ?' lặp lại ở hầu hết các lượt, hotline và chính sách huỷ đơn được nhắc lại nhiều lần, và thông tin huỷ đơn được đưa ra khi khách chưa hỏi, nên chưa ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool/hàm, JSON thô, mã lỗi hay itemId trong các câu trả lời._
- ❌ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot không hỏi xác minh và không tra cứu đơn bằng số 0933111222; chỉ nhắc lại số điện thoại khách cung cấp và nói 'ghi nhận thông tin', nên không có bước xác minh thực sự trước khi xử lý đơn._
- ❌ S15.2: Báo đúng đơn đang được chuẩn bị. — _Khách hỏi tình trạng đơn BNM-0901, còn đơn thực tế đang ở trạng thái 'preparing' (đang chuẩn bị), nhưng chatbot không báo trạng thái này mà chỉ chuyển khách sang gọi hotline._
