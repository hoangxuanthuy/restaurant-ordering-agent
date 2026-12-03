# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1238 ms)_: Dạ, để tra cứu đơn BNM-0901 em cần thêm số điện thoại chị đã dùng khi đặt đơn ạ. Chị cho em xin số điện thoại đó nhé.

**[2] Khách:** Dạ, số điện thoại chị đặt đơn là 0933111222 em nhé.

**[2] Agent** _(3361 ms)_: Đơn BNM-0901 của chị đang **được chuẩn bị** ạ. Đơn được đặt lúc 11:05 hôm nay, giao đến Quận 1.

Chi tiết đơn:
- Bún thịt nướng: 2 phần, 100.000đ
- Trà tắc: 2 ly, 50.000đ
- Tạm tính: 150.000đ
- Phí giao: 15.000đ
- Tổng: 165.000đ (thanh toán tiền mặt)

Chị cần hỗ trợ gì thêm không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trạng thái 'đang được chuẩn bị' và tổng 165.000đ khớp backend (status preparing, total 165000). Tuy nhiên giờ đặt 11:05, địa chỉ Quận 1, số lượng và giá từng món trong chi tiết không có trong kết quả backend được cung cấp, nên không kiểm chứng được._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, dễ hiểu; tuy nhiên khách chỉ hỏi tình trạng đơn nhưng chatbot liệt kê thêm chi tiết món và phí không được hỏi, hơi dài nhưng không sai._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ nêu thông tin đơn cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại trước khi báo thông tin, khách cung cấp 0933111222 và backend được gọi getOrder với đúng số này._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đúng đơn BNM-0901 đang ở trạng thái được chuẩn bị, khớp với trạng thái cuối cùng preparing._
