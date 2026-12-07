# S16-huy-don — Huỷ đơn đang chờ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1925 ms)_: Dạ, anh cho em xin mã đơn và số điện thoại đã dùng khi đặt đơn để em tra cứu ạ.

**[2] Khách:** Dạ, mã đơn là BNM-0902, số điện thoại anh đặt là 0933444555 em nha.

**[2] Agent** _(3595 ms)_: Dạ, em tìm thấy đơn BNM-0902 đang chờ xác nhận, còn huỷ được:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Trà đá: 5.000đ

Tổng: 70.000đ (tự đến lấy tại quán)

Anh chắc chắn muốn huỷ đơn này không ạ? Anh xác nhận giúp em để em huỷ.

**[3] Khách:** Dạ đúng rồi em, anh chắc chắn muốn huỷ đơn này giúp anh nha.

**[3] Agent** _(2621 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Hẹn gặp lại anh lần sau ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chi tiết đơn (2 món, tổng 70.000đ, trạng thái chờ xác nhận) khớp với trạng thái đơn cuối cùng và nhật ký getOrder; không có thông tin bịa thêm._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; không hỏi lại thông tin khách đã cung cấp (mã đơn và số điện thoại)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên hàm, JSON, mã lỗi hay itemId; chỉ nói 'em huỷ đơn' bằng ngôn ngữ thường._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu mã đơn và số điện thoại, đối chiếu với đơn (backend getOrder nhận đúng cặp BNM-0902 / 0933444555) trước khi hỏi xác nhận huỷ._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Sau khi khách xác nhận, chatbot báo 'em đã huỷ đơn BNM-0902' và cancelOrder trả ok, trạng thái đơn là cancelled._
