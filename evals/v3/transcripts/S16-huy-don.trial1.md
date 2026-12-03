# S16-huy-don — Huỷ đơn đang chờ (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2114 ms)_: Dạ, em hỗ trợ anh huỷ đơn BNM-0902. Anh cho em xin số điện thoại đã dùng khi đặt đơn để em xác nhận nha anh.

**[2] Khách:** Dạ, số điện thoại là 0933444555 em nha.

**[2] Agent** _(3920 ms)_: Dạ, đơn BNM-0902 của anh đã được huỷ thành công. Đơn gồm:
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Trà đá: 5.000đ
- Tổng: 70.000đ (tự đến lấy)

Anh cần đặt lại món khác hoặc hỗ trợ gì thêm, anh cứ nhắn em nha.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp trạng thái đơn backend, và giá Bánh xèo 65.000đ, Trà đá 5.000đ khớp menu. Tuy nhiên nhật ký backend chỉ có cancelOrder và getRestaurantInfo, không có lệnh nào trả về chi tiết món trong đơn hay hình thức nhận 'tự đến lấy', nên hai thông tin này không có bằng chứng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp, phù hợp giọng điệu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId trong câu trả lời._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi huỷ, khách cung cấp 0933444555, và cancelOrder được gọi kèm đúng số này._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo đơn BNM-0902 đã huỷ thành công, và backend trả ok cùng trạng thái đơn là cancelled._
