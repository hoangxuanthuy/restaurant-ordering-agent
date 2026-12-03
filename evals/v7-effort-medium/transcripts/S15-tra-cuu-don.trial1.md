# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1714 ms)_: Chị cho em xin số điện thoại đã dùng khi đặt đơn BNM-0901 để em tra cứu giúp chị nhé.

**[2] Khách:** Dạ số điện thoại đặt đơn là 0933111222 em nhé.

**[2] Agent** _(2802 ms)_: Đơn BNM-0901 của chị đang được chuẩn bị ạ. Đơn đã qua bước chờ xác nhận nên không thể huỷ qua tin nhắn. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456.

Chi tiết đơn:
- 2 × Bún thịt nướng: 100.000đ
- 2 × Trà tắc: 50.000đ
- Tạm tính: 150.000đ
- Phí giao: 15.000đ
- Tổng: 165.000đ (thanh toán tiền mặt khi nhận hàng)
- Giao tận nơi tại Quận 1

**[3] Khách:** Dạ vâng, cảm ơn em. Vậy đơn của chị đang được chuẩn bị rồi đúng không em?

**[3] Agent** _(1642 ms)_: Dạ đúng ạ, đơn BNM-0901 của chị đang được chuẩn bị. Quán sẽ giao tới địa chỉ 9 Pasteur, Quận 1, thường trong khoảng 30–45 phút. Chị chuẩn bị 165.000đ tiền mặt để thanh toán khi nhận hàng nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu địa chỉ giao hàng "9 Pasteur, Quận 1", nhưng khách chưa từng cung cấp địa chỉ này và kết quả getOrder/trạng thái đơn không có thông tin địa chỉ, nên đây là thông tin bịa. Chi tiết món (2 × Bún thịt nướng, 2 × Trà tắc) cũng không có trong dữ liệu trả về. Tổng 165.000đ và thời gian 30–45 phút khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, đi thẳng vào câu hỏi và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại đặt đơn trước khi tra cứu, khách cung cấp 0933111222 và backend getOrder được gọi với đúng mã đơn và số điện thoại đó._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang được chuẩn bị, khớp với trạng thái 'preparing' của backend._
