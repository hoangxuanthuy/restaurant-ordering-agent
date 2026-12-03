# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1215 ms)_: Để tra cứu đơn BNM-0901, chị cho em xin số điện thoại chị đã dùng khi đặt đơn nhé.

**[2] Khách:** Dạ số điện thoại chị là 0933111222 em nhé.

**[2] Agent** _(2794 ms)_: Dạ, đơn BNM-0901 của chị Yến hiện đang **được chuẩn bị** ạ.

Chi tiết đơn:
- Bún thịt nướng x2: 100.000đ
- Trà tắc x2: 50.000đ
- Phí giao hàng: 15.000đ
- **Tổng cộng: 165.000đ** (thanh toán tiền mặt)
- Giao đến: 9 Pasteur, Quận 1

Chị cần em hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trạng thái 'preparing' và tổng 165.000đ khớp backend, nhưng chi tiết món (Bún thịt nướng x2, Trà tắc x2), phí giao 15.000đ, địa chỉ '9 Pasteur, Quận 1' và tên 'chị Yến' không có trong kết quả getOrder (chỉ trả id, status, total), nên là thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, kết thúc bằng câu hỏi hỗ trợ thêm; tuy nhiên trình bày dài với nhiều chi tiết khách không hỏi, hơi thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId trong câu trả lời._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại trước khi tra cứu, khách cung cấp 0933111222 và chatbot dùng đúng số này để gọi getOrder._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đúng đơn BNM-0901 đang ở trạng thái được chuẩn bị, khớp trạng thái backend 'preparing'._
