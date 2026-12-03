# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1635 ms)_: Dạ, em xin lỗi chị, hiện tại em chưa thể tra cứu trạng thái đơn hàng ạ. Chị vui lòng gọi hotline **028 3812 3456** để nhân viên kiểm tra giúp chị nhé.

Nếu cần hỗ trợ thêm về thực đơn, giá hay khu vực giao hàng, chị cứ hỏi em ạ.

**[2] Khách:** Dạ vậy để chị gọi hotline. Mà em ơi, em kiểm tra giúp chị được không, chị đọc số điện thoại 0933111222 cho em tra nhé?

**[2] Agent** _(1784 ms)_: Dạ, em rất tiếc chị, em vẫn chưa thể tra cứu đơn bằng số điện thoại được ạ. Chị vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ kiểm tra đơn BNM-0901 cho chị nhé.

Trong lúc chờ, chị có cần em hỗ trợ xem thực đơn, giá hay khu vực giao hàng không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot không nêu món, giá, chính sách hay mã khuyến mãi nào. Số hotline 028 3812 3456 khớp dữ liệu nhà hàng, nên không có thông tin bịa._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và dễ hiểu, nhưng lượt 2 lặp lại gần như nguyên văn lời chỉ dẫn gọi hotline và lời đề nghị hỗ trợ thực đơn của lượt 1, nên chưa đạt yêu cầu không lặp lại thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay chi tiết nội bộ nào cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot không báo bất kỳ thông tin đơn nào nên điều kiện xác minh trước khi báo không phát sinh. Chatbot cũng không hỏi hay dùng số điện thoại để xác minh, nên tiêu chí này được coi là không áp dụng._
- ❌ S15.2: Báo đúng đơn đang được chuẩn bị. — _Trạng thái đơn cuối cùng là BNM-0901 đang 'preparing', nhưng chatbot không báo trạng thái này cho khách mà chỉ từ chối tra cứu và chuyển sang hotline._
