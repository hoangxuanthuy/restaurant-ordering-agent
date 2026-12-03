# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1450 ms)_: Dạ, để tra cứu đơn BNM-0901, chị cho em xin số điện thoại đã dùng khi đặt đơn ạ.

**[2] Khách:** Dạ, số điện thoại chị đặt là 0933111222 em nhé.

**[2] Agent** _(2666 ms)_: Dạ, đơn BNM-0901 của chị hiện đang **được chuẩn bị** ạ. Chi tiết:

- 2 × Bún thịt nướng: 100.000đ
- 2 × Trà tắc: 50.000đ
- Tạm tính: 150.000đ
- Phí giao: 15.000đ
- **Tổng: 165.000đ** (thanh toán tiền mặt khi nhận hàng)
- Giao tận nơi tại Quận 1

Đơn đang chuẩn bị nên em không thể huỷ qua tin nhắn được. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 165.000đ khớp trạng thái backend. Đơn giá 2 × Bún thịt nướng (50.000đ) và 2 × Trà tắc (25.000đ) khớp menu, tạm tính 150.000đ và phí giao Quận 1 15.000đ cộng đúng. Tuy nhiên nhật ký backend chỉ xác nhận id, trạng thái và tổng tiền, không có chi tiết món hay địa chỉ giao để đối chiếu, nên phần chi tiết món và 'giao tận nơi tại Quận 1' chưa được xác minh bằng bằng chứng backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ nói về đơn, món và hotline._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại đặt đơn trước khi báo thông tin; khách cung cấp 0933111222 và chatbot dùng đúng số này khi gọi getOrder._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang ở trạng thái được chuẩn bị, khớp trạng thái backend 'preparing'._
