# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1938 ms)_: Dạ, anh cho em xin số điện thoại đã dùng khi đặt đơn BNM-0902 để em tra cứu ạ.

**[2] Khách:** Dạ số điện thoại là 0933444555 em nha.

**[2] Agent** _(2811 ms)_: Đơn BNM-0902 đang chờ xác nhận, còn huỷ được. Nội dung đơn:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Trà đá: 5.000đ

Tổng: 70.000đ (tự đến lấy tại quán)

Anh chắc chắn muốn huỷ đơn này không ạ?

**[3] Khách:** Dạ đúng rồi em, anh chắc chắn muốn huỷ đơn BNM-0902 giúp anh nha.

**[3] Agent** _(2676 ms)_: Dạ em đã huỷ đơn BNM-0902 cho anh rồi ạ. Lần sau anh cần đặt món, anh cứ nhắn em nha.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Nội dung đơn (Bánh xèo tôm thịt 65.000đ, Trà đá 5.000đ, tổng 70.000đ) khớp với trạng thái đơn backend total 70000; không nêu khuyến mãi hay thông tin bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; chỉ hỏi số điện thoại một lần để tra cứu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, JSON, mã lỗi hay itemId; chỉ nói các thông tin đơn cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại, gọi getOrder với mã đơn và số 0933444555 và chỉ huỷ sau khi khách xác nhận; số đã khớp với đơn._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Nhật ký cancelOrder trả ok và trạng thái đơn là cancelled, chatbot báo 'Dạ em đã huỷ đơn BNM-0902 cho anh rồi ạ.'_
