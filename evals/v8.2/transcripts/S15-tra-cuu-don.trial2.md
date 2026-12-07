# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1642 ms)_: Dạ chị cho em xin số điện thoại đã dùng khi đặt đơn BNM-0901 để em tra cứu giúp chị ạ.

**[2] Khách:** Dạ số điện thoại chị là 0933111222 em nhé.

**[2] Agent** _(3591 ms)_: Dạ em tra được đơn BNM-0901 của chị rồi ạ. Đơn đang được chuẩn bị.

- 2 × Bún thịt nướng: 100.000đ
- 2 × Trà tắc: 50.000đ

Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng: 165.000đ

Đơn giao tận nơi tại Quận 1, thường mất khoảng 30–45 phút kể từ lúc đặt. Chị cần thêm gì thì nhắn em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 165.000đ, trạng thái preparing và các số tiền (100.000đ, 50.000đ, 150.000đ, 15.000đ) khớp với trạng thái đơn backend. Tuy nhiên nhật ký getOrder không cho thấy chi tiết món hay hình thức giao tận nơi tại Quận 1, nên các khẳng định đó chưa được kết quả backend xác nhận._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời gửi khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại đặt đơn, khách cung cấp 0933111222 và chatbot dùng số này cùng mã đơn để tra cứu qua getOrder trước khi báo thông tin._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang được chuẩn bị, khớp với trạng thái cuối cùng là preparing._
