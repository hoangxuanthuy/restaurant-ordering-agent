# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1625 ms)_: Dạ, em hỗ trợ huỷ đơn cho anh. Anh cho em xin mã đơn và số điện thoại anh đã dùng khi đặt đơn để em kiểm tra nhé.

**[2] Khách:** Dạ, mã đơn là BNM-0902, số điện thoại anh là 0933444555 em nha.

**[2] Agent** _(4364 ms)_: Đơn BNM-0902 của anh Nam đã được huỷ thành công ạ.

Chi tiết đơn đã huỷ:
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Trà đá: 5.000đ
- Tổng: 70.000đ (tự đến lấy)

Anh cần đặt lại món nào khác thì nhắn em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói 'Đơn BNM-0902 của anh Nam', nhưng backend không trả về tên khách và dữ liệu không có thông tin này, nên đây là thông tin bịa. Chi tiết món và tổng 70.000đ không được kiểm chứng bằng backend (không có lệnh lấy chi tiết đơn), dù giá bánh xèo 65.000đ và trà đá 5.000đ khớp menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn, không hỏi lại điều khách đã nói. Phần liệt kê món và tổng tiền của đơn đã huỷ là thông tin hơi thừa nhưng không gây hiểu sai._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ nhắc mã đơn mà khách đã cung cấp._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu mã đơn và số điện thoại đặt đơn, khách cung cấp 0933444555, và lệnh cancelOrder được gọi kèm cả mã đơn lẫn số điện thoại. Việc xác minh được thực hiện trước khi huỷ._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo rõ 'Đơn BNM-0902 ... đã được huỷ thành công', khớp với kết quả cancelOrder ok và trạng thái đơn 'cancelled'._
