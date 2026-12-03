# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2263 ms)_: Dạ, để tra cứu đơn BNM-0901 em cần thêm số điện thoại di động mà chị đã dùng khi đặt đơn ạ. Chị vui lòng cho em xin số điện thoại để em kiểm tra giúp chị nhé.

**[2] Khách:** Dạ, số điện thoại chị đặt đơn là 0933111222 em nhé.

**[2] Agent** _(3989 ms)_: Dạ, em đã tìm thấy đơn BNM-0901 của chị ạ. Đơn đang được chuẩn bị trong bếp. Chi tiết đơn:
- Bún thịt nướng x2: 100.000đ
- Trà tắc x2: 50.000đ
Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 165.000đ (thanh toán tiền mặt khi nhận hàng)
Địa chỉ giao: 9 Pasteur, Quận 1.
Nếu chị cần thay đổi hoặc huỷ đơn đang chuẩn bị, vui lòng gọi hotline 028 3812 3456 để được hỗ trợ ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Đơn giá Bún thịt nướng 50.000đ và Trà tắc 25.000đ khớp menu; tạm tính 150.000đ, phí giao Quận 1 15.000đ và tổng 165.000đ khớp trạng thái backend (total 165000). Nhật ký getOrder chỉ ghi 'ok' nên số lượng món và địa chỉ giao không kiểm chứng được từ bằng chứng hiện có, nhưng không thấy dấu hiệu bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp và không có nội dung thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ nêu thông tin đơn cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại trước, khách cung cấp 0933111222, và backend được gọi getOrder với đúng số điện thoại đó trước khi báo thông tin đơn._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang được chuẩn bị, khớp với trạng thái 'preparing' của backend._
