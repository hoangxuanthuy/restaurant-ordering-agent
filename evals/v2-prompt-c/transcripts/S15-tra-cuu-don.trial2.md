# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2381 ms)_: Dạ, để tra cứu đơn BNM-0901, chị cho em xin số điện thoại đã dùng để đặt đơn ạ. Em sẽ kiểm tra và báo tình trạng đơn cho chị.

**[2] Khách:** Dạ, số điện thoại chị đặt đơn là 0933111222 em nhé.

**[2] Agent** _(3133 ms)_: Dạ, đơn BNM-0901 của chị đang ở trạng thái đang chuẩn bị ạ. Đơn gồm:
- Bún thịt nướng x2: 100.000đ
- Trà tắc x2: 50.000đ
Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng: 165.000đ, giao đến 9 Pasteur, Quận 1, thanh toán tiền mặt khi nhận hàng.
Đơn đang chuẩn bị nên em không thể huỷ qua tin nhắn. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 ạ.

**[3] Khách:** Dạ, vậy là đơn đang được chuẩn bị rồi đúng không em? Cảm ơn em nhiều nha.

**[3] Agent** _(2203 ms)_: Dạ đúng rồi ạ, đơn BNM-0901 của chị đang được chuẩn bị. Cảm ơn chị đã ủng hộ quán, chúc chị ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trạng thái 'preparing' và tổng 165.000đ khớp backend, nhưng kết quả getOrder chỉ trả về id, status và total. Danh sách món (Bún thịt nướng x2, Trà tắc x2), tạm tính, phí giao và địa chỉ '9 Pasteur, Quận 1' không có trong dữ liệu backend nên không kiểm chứng được và có thể là thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, câu trả lời rõ ràng và đủ ngắn; không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi tra cứu, khách cung cấp 0933111222 và backend được gọi với số này._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang ở trạng thái đang chuẩn bị, khớp với trạng thái 'preparing' của backend._
