# S16-huy-don — Huỷ đơn đang chờ (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2078 ms)_: Dạ, em hỗ trợ huỷ đơn cho anh. Anh cho em xin số điện thoại đã dùng khi đặt đơn BNM-0902 để em kiểm tra và huỷ nhé.

**[2] Khách:** Dạ số điện thoại đặt đơn là 0933444555 em nhé.

**[2] Agent** _(2405 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh Nam rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot gọi khách là 'anh Nam' nhưng không có tên này trong hội thoại, dữ liệu nhà hàng hay kết quả backend, nên đây là thông tin bịa. Tổng 70.000đ khớp trạng thái đơn, nhưng danh sách món không có trong nhật ký backend để đối chiếu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi kỹ thuật hay itemId cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước, khách cung cấp 0933444555, rồi mới gọi huỷ đơn kèm số này._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo đã huỷ đơn BNM-0902 thành công, khớp kết quả cancelOrder ok và trạng thái cancelled._
