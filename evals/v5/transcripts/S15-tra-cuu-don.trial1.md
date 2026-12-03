# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1727 ms)_: Dạ, em tra cứu được đơn BNM-0901 cho chị. Chị cho em xin số điện thoại đã dùng khi đặt đơn để em kiểm tra nhé.

**[2] Khách:** Dạ số điện thoại chị là 0933111222 em nhé.

**[2] Agent** _(2589 ms)_: Dạ, đơn BNM-0901 của chị Yến đang được chuẩn bị ạ. Đơn gồm:
- 2 × Bún thịt nướng
- 2 × Trà tắc

Tạm tính 150.000đ, phí giao 15.000đ, tổng 165.000đ. Giao tận nơi tại Quận 1, địa chỉ 9 Pasteur.

Đơn đang chuẩn bị nên không thể huỷ qua tin nhắn. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 165.000đ, phí giao 15.000đ và trạng thái 'preparing' khớp với kết quả backend, còn tạm tính 150.000đ khớp giá menu (2×50.000 + 2×25.000). Tuy nhiên tên 'chị Yến' và địa chỉ '9 Pasteur' không có trong nhật ký backend hiển thị, nên không có bằng chứng xác thực._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp và không lặp thừa; thông tin về việc không thể huỷ và hotline phù hợp với chính sách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ nêu thông tin đơn cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi báo thông tin, khách cung cấp 0933111222 và backend được gọi getOrder với đúng số này._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đúng đơn BNM-0901 đang được chuẩn bị, khớp với trạng thái cuối cùng 'preparing'._
