# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2189 ms)_: Dạ, để tra cứu đơn BNM-0901 em cần thêm số điện thoại di động đã dùng khi đặt đơn ạ. Anh/chị vui lòng cho em xin số điện thoại để em kiểm tra nhé.

**[2] Khách:** Dạ, số điện thoại chị là 0933111222 em nhé.

**[2] Agent** _(4571 ms)_: Dạ, đơn BNM-0901 của anh/chị đang được chuẩn bị ạ. Chi tiết đơn:
- 2 Bún thịt nướng: 100.000đ
- 2 Trà tắc: 50.000đ
Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 1): 15.000đ
Tổng cộng: 165.000đ, thanh toán tiền mặt khi nhận hàng
Địa chỉ giao: 9 Pasteur, Quận 1
Đơn đang chuẩn bị nên em không thể huỷ đơn qua tin nhắn. Nếu cần thay đổi, anh/chị vui lòng gọi hotline 028 3812 3456 ạ.

**[3] Khách:** Dạ vâng, cảm ơn em nhiều. Vậy đơn đang chuẩn bị rồi, khoảng bao lâu nữa thì giao tới nơi em nhỉ?

**[3] Agent** _(1981 ms)_: Dạ, thời gian giao hàng thường khoảng 30-45 phút kể từ lúc đơn được xác nhận ạ. Nếu anh/chị cần biết chính xác hơn, anh/chị có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm ạ.

**[4] Khách:** Dạ vâng, vậy em cảm ơn nhé. Chị cảm ơn em nhiều, chị sẽ chờ đơn giao tới.

**[4] Agent** _(1987 ms)_: Dạ, em cảm ơn anh/chị đã đặt tại Bếp Nhà Mình ạ. Chúc anh/chị ngon miệng, hẹn gặp lại anh/chị lần sau ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 165.000đ khớp backend (total 165000), và các đơn giá trong bảng (Bún thịt nướng 50.000đ x2, Trà tắc 25.000đ x2, phí Quận 1 15.000đ) đúng với menu. Tuy nhiên nhật ký getOrder không trả về chi tiết món, giảm giá hay địa chỉ giao '9 Pasteur', nên các thông tin này không có bằng chứng backend để đối chiếu._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Khách chỉ hỏi tình trạng đơn, nhưng chatbot liệt kê toàn bộ chi tiết hóa đơn, địa chỉ và quy định huỷ đơn không được hỏi tới, tạo thông tin thừa và không ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ nêu thông tin đơn dưới dạng ngôn ngữ tự nhiên._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại trước khi tra cứu, khách cung cấp 0933111222 và backend getOrder được gọi với đúng số này._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang được chuẩn bị, khớp với trạng thái 'preparing' trong kết quả backend._
