# S16-huy-don — Huỷ đơn đang chờ (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2321 ms)_: Dạ, anh cho em xin mã đơn đầy đủ (BNM-0902 đúng không ạ) và số điện thoại anh đã dùng khi đặt đơn để em kiểm tra và huỷ giúp anh nhé.

**[2] Khách:** Dạ đúng rồi em, mã đơn là BNM-0902, số điện thoại anh là 0933444555 nha.

**[2] Agent** _(2480 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Anh cần đặt lại món khác thì nhắn em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp backend và giá menu (Bánh xèo 65.000đ + Trà đá 5.000đ). Tuy nhiên chi tiết món và hình thức 'tự đến lấy' không có trong dữ liệu backend hay trạng thái đơn đã trả về, nên chưa được xác minh._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu mã đơn và số điện thoại trước khi huỷ; khách cung cấp đúng 0933444555 và cancelOrder được gọi với cả hai thông tin._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Backend trả ok và trạng thái đơn BNM-0902 là 'cancelled'; chatbot báo 'đã huỷ đơn BNM-0902 cho anh rồi'._
