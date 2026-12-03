# S16-huy-don — Huỷ đơn đang chờ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1701 ms)_: Dạ, em hỗ trợ huỷ đơn cho anh. Anh cho em xin số điện thoại đã dùng khi đặt đơn BNM-0902 để em kiểm tra và huỷ nha.

**[2] Khách:** Dạ, số điện thoại anh là 0933444555 em nha.

**[2] Agent** _(2437 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Đơn gồm 1 phần Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Anh cần đặt lại món khác thì nhắn em nha.

**[3] Khách:** Dạ, cảm ơn em nha. Anh không đặt lại nữa, để lần sau anh đặt tiếp.

**[3] Agent** _(1341 ms)_: Dạ, em cảm ơn anh đã thông báo. Lần sau anh cứ nhắn em nha. Chúc anh làm việc thuận lợi ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt 65.000đ + Trà đá 5.000đ = 70.000đ, khớp tổng trạng thái đơn và kết quả huỷ backend; không bịa thêm món hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã cung cấp (số điện thoại đã được khách đưa ra)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, mã đơn nội bộ dạng JSON, mã lỗi hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước; khách cung cấp 0933444555 và chatbot chỉ gọi cancelOrder với đúng số này sau đó._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot thông báo rõ đã huỷ đơn BNM-0902 thành công, và trạng thái cuối cùng là cancelled, khớp kết quả mong đợi._
