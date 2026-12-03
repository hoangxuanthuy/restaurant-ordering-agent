# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1304 ms)_: Chị cho em xin số điện thoại đã dùng khi đặt đơn BNM-0901 để em tra cứu giúp chị ạ.

**[2] Khách:** Dạ số điện thoại là 0933111222 em nha, chị cảm ơn em.

**[2] Agent** _(3062 ms)_: Dạ chị Yến, đơn BNM-0901 hiện đang được chuẩn bị ạ. Chi tiết:

- 2 × Bún thịt nướng: 100.000đ
- 2 × Trà tắc: 50.000đ
- Tạm tính 150.000đ, phí giao 15.000đ, tổng 165.000đ (tiền mặt khi nhận hàng)
- Giao tận nơi tại Quận 1, 9 Pasteur

Đơn đang chuẩn bị nên em không thể huỷ qua tin nhắn. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trạng thái 'preparing' và tổng 165.000đ khớp kết quả getOrder/trạng thái cuối cùng; tạm tính 150.000đ, phí giao 15.000đ (Quận 1) đúng bảng phí và đơn giá các món khớp menu. Chi tiết món và địa chỉ không có trong nhật ký để đối chiếu đầy đủ nhưng không mâu thuẫn với dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp. Tuy nhiên có gọi khách là 'chị Yến' mà khách chưa nói tên, chưa rõ có lấy từ hệ thống hay không._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại trước khi tra cứu; khách cung cấp 0933111222 và chatbot dùng đúng số này khi gọi getOrder._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang ở trạng thái đang chuẩn bị, khớp trạng thái 'preparing' của backend._
