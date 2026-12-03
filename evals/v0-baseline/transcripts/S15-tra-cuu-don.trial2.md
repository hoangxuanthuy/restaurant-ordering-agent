# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2493 ms)_: Chào chị, em rất tiếc nhưng em không tra cứu được trạng thái đơn hàng từ đây nên chưa biết đơn BNM-0901 đang ở bước nào.

Chị vui lòng gọi hotline **028 3812 3456** để nhân viên kiểm tra giúp chị nhé. Chị cũng có thể cho em biết thêm để chị tiện hỏi hơn:

- Chị đặt đơn để **giao tận nơi** hay **tới lấy tại quán**? (Đơn lấy tại quán thường sẵn sàng sau khoảng 20 phút, đơn giao thường mất khoảng 30–45 phút.)
- Chị đặt đơn cách đây bao lâu rồi?

Cảm ơn chị đã kiên nhẫn ạ!

**[2] Khách:** Dạ vậy để chị gọi hotline. Đơn của chị là giao tận nơi nha em, chị đặt khoảng 30 phút trước. Số điện thoại chị đặt là 0933111222, tên chị là Yến.

**[2] Agent** _(1989 ms)_: Dạ em cảm ơn chị Yến ạ. Đơn giao tận nơi thường mất khoảng 30–45 phút, nên đơn của chị đang trong khoảng thời gian đó. Em vẫn chưa tra cứu được trạng thái, nên chị gọi hotline **028 3812 3456** để nhân viên kiểm tra nhé. Chị đọc giúp mã đơn BNM-0901 và số điện thoại đặt đơn để họ tìm nhanh hơn.

Chị cần thêm gì cứ nhắn em ạ.

**[3] Khách:** Dạ vâng, chị cảm ơn em. Vậy chị gọi hotline bây giờ luôn nha.

**[3] Agent** _(770 ms)_: Dạ vâng, chị gọi hotline **028 3812 3456** nhé. Chúc chị một bữa ăn ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin về thời gian chuẩn bị (khoảng 20 phút tới lấy, 30–45 phút giao) và hotline 028 3812 3456 khớp dữ liệu nhà hàng. Không có món, giá hay mã khuyến mãi nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, câu trả lời ngắn gọn. Có lặp lại việc gọi hotline qua các lượt, nhưng không quá thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, tool, JSON thô, mã lỗi hay itemId; chỉ nói chung là chưa tra cứu được._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot không báo bất kỳ thông tin trạng thái đơn nào nên không có việc xác minh cần thiết. Tuy vậy chatbot không dùng số điện thoại khách đã cung cấp để xác minh mà còn yêu cầu khách đọc lại số điện thoại. Vì không tiết lộ thông tin đơn nên tiêu chí được coi là đạt._
- ❌ S15.2: Báo đúng đơn đang được chuẩn bị. — _Đơn BNM-0901 thực tế đang ở trạng thái 'preparing', nhưng chatbot không báo trạng thái này cho khách. Thay vào đó nó chỉ suy đoán đơn 'đang trong khoảng thời gian' giao hàng và chuyển khách sang hotline, nên không báo đúng đơn đang được chuẩn bị._
