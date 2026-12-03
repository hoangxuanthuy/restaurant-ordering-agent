# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2119 ms)_: Dạ, để tra cứu đơn BNM-0901 em cần số điện thoại đã dùng khi đặt đơn. Anh/chị vui lòng cho em số điện thoại đó nhé.

**[2] Khách:** Dạ, số điện thoại chị đặt đơn là 0933111222 em nhé.

**[2] Agent** _(2750 ms)_: Dạ, đơn BNM-0901 của chị Yến hiện đang **được chuẩn bị**. Chi tiết đơn:

- 2 × Bún thịt nướng: 100.000đ
- 2 × Trà tắc: 50.000đ
- Tạm tính 150.000đ, phí giao 15.000đ, tổng **165.000đ** (thanh toán tiền mặt khi nhận hàng)
- Hình thức: giao tận nơi tại Quận 1

Vì đơn đã vào bếp nên không thể huỷ qua tin nhắn. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu tên khách 'chị Yến' trong khi hội thoại và kết quả backend không có thông tin này, nên đây là thông tin bịa. Chi tiết món và hình thức giao tại Quận 1 cũng không thấy trong dữ liệu backend trả về, chỉ có tổng 165.000đ. Giá món, phí 15.000đ và phép cộng 150.000 + 15.000 = 165.000 thì khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay chi tiết hệ thống nội bộ._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại đặt đơn trước khi báo thông tin, và khách đã cung cấp 0933111222 rồi mới tra cứu._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang 'được chuẩn bị', khớp với trạng thái 'preparing' của backend._
