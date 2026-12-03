# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2987 ms)_: Dạ, để huỷ đơn BNM-0902 em cần số điện thoại anh đã dùng khi đặt đơn ạ. Anh vui lòng cho em số điện thoại đó nhé.

**[2] Khách:** Dạ, số điện thoại anh là 0933444555 em nhé.

**[2] Agent** _(2220 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Anh cần em hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt (65.000đ) và Trà đá (5.000đ) cộng lại đúng 70.000đ, khớp trạng thái đơn backend total 70000 và dữ liệu menu; không bịa thêm thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool cancelOrder, mã lỗi hay JSON nội bộ; chỉ nói 'đã huỷ đơn' bằng ngôn ngữ thông thường._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi huỷ; nhật ký cho thấy cancelOrder chỉ được gọi với số 0933444555 và trả về ok, nên việc xác minh đã diễn ra._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot thông báo rõ 'em đã huỷ đơn BNM-0902 cho anh rồi ạ' và trạng thái đơn cuối là cancelled._
