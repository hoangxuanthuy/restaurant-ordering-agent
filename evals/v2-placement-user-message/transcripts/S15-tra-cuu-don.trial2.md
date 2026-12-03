# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2293 ms)_: Dạ, để tra cứu đơn BNM-0901 em cần thêm số điện thoại mà chị đã dùng khi đặt đơn ạ. Chị cho em xin số điện thoại để em kiểm tra nhé.

**[2] Khách:** Dạ, số điện thoại của chị là 0933111222 em nhé.

**[2] Agent** _(4117 ms)_: Dạ, em đã tìm thấy đơn BNM-0901 của chị ạ. Đơn đang được chuẩn bị. Thông tin đơn:
- 2 phần Bún thịt nướng: 100.000đ
- 2 Trà tắc: 50.000đ
- Tạm tính: 150.000đ
- Phí giao hàng (Quận 1): 15.000đ
- Tổng cộng: 165.000đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 9 Pasteur, Quận 1. Đơn giao thường mất khoảng 30-45 phút ạ. Nếu cần hỗ trợ thêm, chị gọi hotline 028 3812 3456 giúp em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Đơn giá món (Bún thịt nướng 50.000đ, Trà tắc 25.000đ), tạm tính, phí Quận 1 15.000đ và tổng 165.000đ khớp menu và backend. Tuy nhiên địa chỉ '9 Pasteur, Quận 1' và danh sách món không có trong kết quả getOrder hay trạng thái đơn cuối cùng, nên không xác minh được._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, trình bày rõ ràng và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool, hàm, JSON thô, mã lỗi hay itemId._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại trước, khách cung cấp 0933111222 và chatbot dùng số này để gọi tra cứu đơn trước khi báo thông tin._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Trạng thái backend là 'preparing' và chatbot báo 'Đơn đang được chuẩn bị' đúng mã đơn BNM-0901._
