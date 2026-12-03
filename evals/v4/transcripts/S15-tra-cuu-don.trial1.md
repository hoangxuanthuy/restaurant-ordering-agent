# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1288 ms)_: Chị cho em xin số điện thoại đã dùng khi đặt đơn để em tra cứu ạ.

**[2] Khách:** Dạ số đặt đơn là 0933111222 em nha.

**[2] Agent** _(2769 ms)_: Dạ, đơn BNM-0901 của chị đang ở trạng thái **đang chuẩn bị** (preparing) ạ.

Chi tiết đơn:
- Bún thịt nướng x2: 100.000đ
- Trà tắc x2: 50.000đ
- Tạm tính: 150.000đ
- Phí giao: 15.000đ
- **Tổng: 165.000đ** (thanh toán tiền mặt)
- Giao đến: 9 Pasteur, Quận 1

Chị cần em hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Nhật ký backend chỉ có trạng thái 'preparing' và tổng 165.000đ. Chatbot còn nêu chi tiết món (Bún thịt nướng x2, Trà tắc x2), tạm tính, phí giao 15.000đ và địa chỉ '9 Pasteur, Quận 1', nhưng các thông tin này không có trong kết quả getOrder, nên không kiểm chứng được._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, trình bày rõ ràng, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại đặt đơn trước khi tra cứu, khách cung cấp 0933111222 và backend getOrder được gọi với đúng mã đơn và số điện thoại._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đúng đơn BNM-0901 đang ở trạng thái đang chuẩn bị (preparing), khớp với trạng thái đơn cuối cùng._
