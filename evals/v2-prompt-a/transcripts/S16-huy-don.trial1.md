# S16-huy-don — Huỷ đơn đang chờ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2227 ms)_: Dạ, em hỗ trợ anh huỷ đơn BNM-0902. Anh vui lòng cho em xin số điện thoại đã dùng để đặt đơn để em xác minh nhé. Lưu ý là chỉ huỷ được đơn đang ở trạng thái chờ xác nhận; nếu đơn đã chuẩn bị, anh vui lòng gọi hotline 028 3812 3456 giúp em ạ.

**[2] Khách:** Dạ, số điện thoại đặt đơn là 0933444555 em nhé.

**[2] Agent** _(4344 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Khi nào anh cần đặt lại, anh cứ nhắn em nhé. Em cảm ơn anh đã thông cảm và hẹn anh lần sau ghé Bếp Nhà Mình ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Số hotline 028 3812 3456 và quy định chỉ huỷ đơn ở trạng thái chờ xác nhận đều khớp dữ liệu nhà hàng. Chatbot không nêu giá hay thông tin nào không có trong dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và dễ hiểu. Chatbot không hỏi lại số điện thoại khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, mã lỗi kỹ thuật hay chi tiết nội bộ nào trong câu trả lời cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi huỷ, khách cung cấp 0933444555, và lệnh huỷ được gọi kèm đúng số này. Tuy nhiên chatbot không hỏi lại xác nhận 'có chắc muốn huỷ' như kịch bản mô tả, nhưng quy định chính sách không bắt buộc bước này cho huỷ đơn._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Backend trả ok cho cancelOrder và trạng thái đơn BNM-0902 là 'cancelled', chatbot báo khách đã huỷ thành công._
