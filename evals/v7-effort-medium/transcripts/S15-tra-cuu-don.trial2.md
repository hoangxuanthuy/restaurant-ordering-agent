# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1543 ms)_: Dạ, để tra cứu đơn BNM-0901 em cần số điện thoại đã dùng khi đặt đơn. Chị cho em xin số này nhé.

**[2] Khách:** Dạ, số điện thoại chị đặt đơn là 0933111222 em nhé.

**[2] Agent** _(2875 ms)_: Dạ, đơn BNM-0901 của chị đang được chuẩn bị ạ. Đơn gồm:
- 2 × Bún thịt nướng: 100.000đ
- 2 × Trà tắc: 50.000đ

Tạm tính 150.000đ, phí giao 15.000đ, tổng 165.000đ. Giao tận nơi tại Quận 1.

Vì đơn đang chuẩn bị nên chị không thể huỷ qua tin nhắn. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 nhé.

**[3] Khách:** Dạ vâng, cảm ơn em. Vậy đơn đang chuẩn bị rồi, em giúp chị giao trước 12h được không ạ?

**[3] Agent** _(2166 ms)_: Dạ, em không thể cam kết giờ giao cho đơn này. Thời gian giao thông thường là 30–45 phút kể từ khi đơn được chuẩn bị, và em không có công cụ để thay đổi hay ghi chú giờ giao cho đơn đang chuẩn bị.

Chị gọi hotline 028 3812 3456 để nhờ nhân viên hỗ trợ ưu tiên giao sớm nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Đơn giá khớp menu (Bún thịt nướng 50.000đ, Trà tắc 25.000đ), phí Quận 1 là 15.000đ, và tổng 165.000đ khớp trạng thái backend. Thời gian giao 30–45 phút và hotline 028 3812 3456 khớp dữ liệu nhà hàng. Nhật ký backend không hiển thị chi tiết món của đơn nên không kiểm chứng được phần liệt kê món, nhưng không thấy thông tin bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và tương đối ngắn gọn. Chatbot không hỏi lại số điện thoại khách đã cung cấp và không lặp lại thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, tool, JSON hay mã lỗi kỹ thuật. Câu 'em không có công cụ để thay đổi hay ghi chú giờ giao' chỉ nêu giới hạn chung, không mô tả chi tiết nội bộ._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi báo thông tin, khách cung cấp 0933111222, và chatbot dùng số này để tra cứu đơn._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang ở trạng thái đang được chuẩn bị, khớp với trạng thái 'preparing' của backend._
