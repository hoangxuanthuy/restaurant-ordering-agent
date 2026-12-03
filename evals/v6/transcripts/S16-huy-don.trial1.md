# S16-huy-don — Huỷ đơn đang chờ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2498 ms)_: Dạ, anh cho em xin mã đơn và số điện thoại đã dùng khi đặt đơn để em kiểm tra và huỷ giúp anh nha.

**[2] Khách:** Dạ, mã đơn là BNM-0902, số điện thoại anh là 0933444555 em nha.

**[2] Agent** _(2715 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói đơn BNM-0902 gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ, khớp trạng thái đơn backend (total 70000) và menu (bánh xèo 65.000 + trà đá 5.000). Không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (cancelOrder), JSON, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu mã đơn và số điện thoại đặt đơn trước khi huỷ, khách cung cấp BNM-0902 và 0933444555, backend cancelOrder nhận đúng cả hai tham số và trả ok._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo 'đã huỷ đơn BNM-0902' và trạng thái đơn cuối là cancelled, khớp với báo cáo cho khách._
