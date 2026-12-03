# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **80** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2519 ms)_: Chào chị, em rất tiếc nhưng hiện em không tra cứu được trạng thái đơn hàng từ đây, nên chưa biết đơn BNM-0901 đang ở bước nào.

Chị vui lòng gọi hotline **028 3812 3456** để nhân viên kiểm tra giúp chị ạ. Nếu chị cần hủy đơn, chỉ hủy được khi đơn còn ở trạng thái chờ xác nhận, và cần cung cấp mã đơn cùng đúng số điện thoại đã đặt. Nếu đơn đang được chuẩn bị, chị vui lòng gọi hotline để được hỗ trợ.

Em có thể giúp chị đặt thêm món hoặc giải đáp về thực đơn, giờ giao hàng hay khuyến mãi không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot không bịa trạng thái đơn; số hotline 028 3812 3456 và quy định hủy đơn (chờ xác nhận, cần mã đơn và đúng số điện thoại) khớp dữ liệu nhà hàng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự nhưng không ngắn gọn: chatbot thêm đoạn hướng dẫn hủy đơn mà khách không hỏi, và câu hỏi cuối lan man sang đặt món, thực đơn, giao hàng, khuyến mãi._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật hay itemId trong câu trả lời._
- ❌ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot không hỏi số điện thoại đặt đơn để xác minh trước khi xử lý yêu cầu tra cứu; nhật ký backend cũng không có lượt tra cứu đơn nào, nó từ chối ngay._
- ❌ S15.2: Báo đúng đơn đang được chuẩn bị. — _Trạng thái cuối cùng của BNM-0901 là 'preparing' (đang chuẩn bị) nhưng chatbot không báo đúng trạng thái này, mà nói không tra cứu được và chuyển khách gọi hotline._
