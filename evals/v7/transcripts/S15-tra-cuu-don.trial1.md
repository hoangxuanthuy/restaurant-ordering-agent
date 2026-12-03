# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1581 ms)_: Chị ơi, để tra cứu đơn BNM-0901 em cần số điện thoại chị đã dùng khi đặt đơn ạ. Chị cho em xin số này nhé.

**[2] Khách:** Số điện thoại chị đặt là 0933111222 em nhé.

**[2] Agent** _(2401 ms)_: Đơn BNM-0901 của chị đang được chuẩn bị ạ. Chi tiết đơn:
- 2 × Bún thịt nướng: 100.000đ
- 2 × Trà tắc: 50.000đ
- Tạm tính 150.000đ, phí giao 15.000đ, tổng 165.000đ
- Giao tận nơi tại Quận 1

Đơn đang ở trạng thái chuẩn bị nên không thể huỷ qua tin nhắn. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Bún thịt nướng (50.000đ/phần) và Trà tắc (25.000đ/phần) khớp menu, phí giao Quận 1 15.000đ khớp bảng khu vực, và tổng 165.000đ khớp kết quả backend (total 165000). Chi tiết giao tận nơi không được xác nhận đầy đủ trong nhật ký nhưng không mâu thuẫn dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp. Độ dài hơi nhiều chi tiết nhưng vẫn dễ đọc._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên hàm/tool, JSON, mã lỗi hay itemId; chỉ có thông tin đơn cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại trước khi tra cứu, khách cung cấp 0933111222 và backend được gọi getOrder với đúng số này._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đúng đơn BNM-0901 đang ở trạng thái chuẩn bị (preparing), khớp trạng thái đơn cuối cùng._
