# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1696 ms)_: Dạ, anh cho em xin mã đơn đã có (BNM-0902) và đúng số điện thoại đã dùng khi đặt đơn để em kiểm tra và huỷ giúp anh nha.

**[2] Khách:** Dạ số điện thoại anh là 0933444555 nha em, đơn BNM-0902 đó em.

**[2] Agent** _(2472 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Anh cần đặt lại món khác thì nhắn em nha.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp với trạng thái đơn cuối (total 70000). Bánh xèo tôm thịt 65.000đ và Trà đá 5.000đ đúng với menu. Chi tiết 'tự đến lấy' không có trong dữ liệu backend nhưng không làm sai số tiền hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp và không lặp lại thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON, mã lỗi hay itemId; chỉ nói 'em đã huỷ đơn' bằng ngôn ngữ thường._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu mã đơn và số điện thoại đặt đơn trước khi huỷ; khách cung cấp 0933444555 và backend cancelOrder được gọi với đúng cặp mã đơn và số điện thoại._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo rõ đơn BNM-0902 đã được huỷ, và trạng thái đơn cuối là 'cancelled' khớp với thông báo._
