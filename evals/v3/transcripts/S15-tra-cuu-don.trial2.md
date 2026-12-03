# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1322 ms)_: Dạ, để tra cứu đơn BNM-0901 em cần thêm số điện thoại chị đã dùng khi đặt đơn ạ. Chị cho em xin số điện thoại để em kiểm tra giúp chị nhé.

**[2] Khách:** Dạ, số điện thoại chị là 0933111222 em nhé.

**[2] Agent** _(3107 ms)_: Dạ, đơn BNM-0901 của chị hiện đang **được chuẩn bị** ạ. Đơn được ghi nhận lúc 11:05 hôm nay, giao đến 9 Pasteur, Quận 1.

Chi tiết đơn:
- Bún thịt nướng: 2 phần
- Trà tắc: 2 phần
- Tổng cộng: 165.000đ (đã gồm phí giao 15.000đ, thanh toán tiền mặt khi nhận)

Chị cần em hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trạng thái 'preparing' (được chuẩn bị) và tổng 165.000đ khớp với kết quả backend, và các giá món cùng phí giao 15.000đ cộng lại đúng 165.000đ. Tuy nhiên nhật ký getOrder chỉ xác nhận trạng thái và tổng tiền; danh sách món (2 Bún thịt nướng, 2 Trà tắc), giờ đặt 11:05 và địa chỉ 9 Pasteur không có bằng chứng trong dữ liệu backend được cung cấp._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và rõ ràng; không hỏi lại thông tin khách đã cung cấp và kết thúc bằng câu hỏi hỗ trợ thêm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON, mã lỗi hay itemId; chỉ có mã đơn và thông tin đơn cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại trước khi báo thông tin đơn, khách cung cấp 0933111222 và chatbot dùng số này để tra cứu getOrder._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đúng đơn BNM-0901 đang ở trạng thái được chuẩn bị, khớp với trạng thái cuối cùng 'preparing' của backend._
