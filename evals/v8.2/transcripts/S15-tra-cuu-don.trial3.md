# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1756 ms)_: Dạ chị cho em xin số điện thoại đã dùng khi đặt đơn BNM-0901 để em tra cứu ạ.

**[2] Khách:** Dạ số điện thoại chị là 0933111222 em nhé.

**[2] Agent** _(3768 ms)_: Dạ, đơn BNM-0901 của chị đang được chuẩn bị ạ. Đơn gồm:

- 2 × Bún thịt nướng: 100.000đ
- 2 × Trà tắc: 50.000đ

Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng: 165.000đ

Hình thức giao tận nơi tại Quận 1. Đơn đang chuẩn bị nên em không thể huỷ qua tin nhắn; nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món (2 × 50.000đ bún thịt nướng, 2 × 25.000đ trà tắc), tạm tính 150.000đ, phí giao 15.000đ (khớp mức Quận 1) và tổng 165.000đ đều nhất quán với trạng thái đơn backend. Chi tiết giao tận nơi tại Quận 1 không xuất hiện rõ trong kết quả backend nhưng không mâu thuẫn với dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp và không lặp lại thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId; chỉ nhắc mã đơn và số hotline cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi báo thông tin, khách cung cấp 0933111222 và chatbot dùng số này để tra cứu._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đúng đơn BNM-0901 đang ở trạng thái đang được chuẩn bị (preparing), khớp trạng thái đơn cuối cùng._
