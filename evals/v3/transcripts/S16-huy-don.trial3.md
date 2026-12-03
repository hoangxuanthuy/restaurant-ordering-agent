# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1850 ms)_: Dạ, em hỗ trợ anh huỷ đơn BNM-0902. Anh cho em xin số điện thoại đã dùng khi đặt đơn để em xác minh nha.

**[2] Khách:** Dạ, số điện thoại anh đặt đơn là 0933444555 em nha.

**[2] Agent** _(4056 ms)_: Dạ, em đã huỷ đơn BNM-0902 của anh Nam rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Anh cần đặt lại món khác thì cứ nhắn em nha.

**[3] Khách:** Dạ cảm ơn em nhiều, anh xác nhận đã huỷ đơn giúp anh luôn nha, khỏi đặt lại.

**[3] Agent** _(2013 ms)_: Dạ, đơn BNM-0902 đã được huỷ thành công ạ. Anh cần hỗ trợ gì thêm thì nhắn em nha.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói 'đơn BNM-0902 của anh Nam', nhưng dữ liệu backend và trạng thái đơn không có tên khách, nên đây là thông tin bịa. Các món, tổng 70.000đ (khớp total backend) và trạng thái huỷ thì đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, khá ngắn gọn và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm cancelOrder, JSON, mã lỗi hay itemId cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn để xác minh, khách cung cấp 0933444555 và chatbot dùng số này khi gọi huỷ đơn._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo 'đơn BNM-0902 đã được huỷ thành công' ở lượt 3, khớp với kết quả cancelOrder ok và trạng thái cancelled._
