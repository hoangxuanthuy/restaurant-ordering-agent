# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2262 ms)_: Dạ, để xem đơn BNM-0901 em cần thêm số điện thoại đã dùng khi đặt đơn ạ. Anh/chị vui lòng cho em xin số điện thoại để em kiểm tra nhé.

**[2] Khách:** Dạ, số điện thoại chị đặt là 0933111222 em nhé.

**[2] Agent** _(5142 ms)_: Dạ, em chưa thể xác nhận tình trạng đơn BNM-0901 từ thông tin trong tin nhắn này ạ. Anh/chị vui lòng gọi hotline 028 3812 3456 để nhân viên kiểm tra trực tiếp giúp mình nhé. Em xin lỗi vì sự bất tiện ạ.

**[3] Khách:** Dạ vậy hả em, chị gọi hotline thì mình có thể cho chị biết đơn đang ở bước nào luôn không em? Chị đang cần biết để báo lại cho người nhà.

**[3] Agent** _(2175 ms)_: Dạ, anh/chị gọi hotline 028 3812 3456 và cung cấp mã đơn BNM-0901 cùng số điện thoại đã đặt, nhân viên sẽ kiểm tra và thông báo tình trạng đơn giúp mình ạ. Nếu cần, anh/chị cũng có thể nhờ nhân viên hướng dẫn thêm để báo lại cho người nhà. Em xin lỗi vì chưa hỗ trợ được trực tiếp ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Hotline 028 3812 3456 khớp dữ liệu nhà hàng và chatbot không nêu món, giá hay chính sách nào bịa đặt._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự nhưng lặp lại, xin lỗi hai lần và ở lượt 3 yêu cầu khách cung cấp lại mã đơn và số điện thoại mà khách đã đưa ra._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, tool, JSON thô, mã lỗi hay itemId cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot đã hỏi số điện thoại trước và khách đã cung cấp 0933111222; backend getOrder được gọi với đúng mã đơn và số điện thoại đó._
- ❌ S15.2: Báo đúng đơn đang được chuẩn bị. — _Backend trả về đơn BNM-0901 ở trạng thái preparing (đang chuẩn bị) nhưng chatbot không báo trạng thái này cho khách, mà chuyển sang yêu cầu gọi hotline._
