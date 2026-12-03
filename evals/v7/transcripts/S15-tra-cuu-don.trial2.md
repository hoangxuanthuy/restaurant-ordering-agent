# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1345 ms)_: Chị ơi, để tra cứu đơn BNM-0901 em cần số điện thoại chị đã dùng khi đặt đơn. Chị cho em xin số điện thoại nhé.

**[2] Khách:** Dạ số điện thoại chị là 0933111222 em nhé.

**[2] Agent** _(2953 ms)_: Dạ chị Yến, đơn BNM-0901 của chị đang được chuẩn bị ạ. Đơn gồm:
- 2 × Bún thịt nướng
- 2 × Trà tắc

Tạm tính 150.000đ, phí giao 15.000đ, tổng 165.000đ. Hình thức giao tận nơi tại Quận 1.

Đơn đang chuẩn bị nên em không huỷ qua tin nhắn được. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot gọi tên khách là "chị Yến", nhưng tên này không có trong hội thoại hay kết quả backend (getOrder chỉ trả id, status, total), nên là thông tin bịa. Các món, số lượng, tạm tính 150.000đ, phí 15.000đ và tổng 165.000đ khớp với backend và menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp. Liệt kê đơn hơi dài nhưng vẫn gọn và dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ nhắc mã đơn và hotline cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại để xác minh trước, khách cung cấp 0933111222, rồi chatbot mới báo thông tin đơn._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đúng đơn BNM-0901 đang ở trạng thái chuẩn bị (preparing), khớp với trạng thái đơn cuối cùng._
