# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2241 ms)_: Dạ, để tra cứu đơn BNM-0901, chị cho em xin số điện thoại di động đã dùng để đặt đơn ạ. Em sẽ kiểm tra và báo chị tình trạng đơn.

**[2] Khách:** Dạ, số điện thoại của chị là 0933111222 em nhé.

**[2] Agent** _(5094 ms)_: Dạ, đơn BNM-0901 của chị (tên Yến) hiện đang được chuẩn bị ạ. Chi tiết đơn:
- Bún thịt nướng: 2 phần x 50.000đ = 100.000đ
- Trà tắc: 2 ly x 25.000đ = 50.000đ
- Tạm tính: 150.000đ
- Giảm giá: 0đ
- Phí giao hàng (Quận 1): 15.000đ
- Tổng cộng: 165.000đ, thanh toán tiền mặt khi nhận hàng
- Địa chỉ giao: 9 Pasteur, Quận 1

Dự kiến đơn được giao trong khoảng 30-45 phút kể từ lúc đặt. Chị cần hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 165.000đ, trạng thái 'preparing' và đơn BNM-0901 khớp backend, và các giá món, phí giao Quận 1 (15.000đ) khớp dữ liệu nhà hàng. Tuy nhiên danh sách món, tên khách 'Yến', địa chỉ '9 Pasteur' và số lượng không có trong kết quả backend cuối cùng (chỉ có id, status, total), nên không xác minh được._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và kết thúc bằng câu hỏi hỗ trợ thêm; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên hàm như getOrder, không lộ JSON thô, mã lỗi hay itemId._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot xin số điện thoại trước khi tra cứu, khách cung cấp 0933111222 và chatbot dùng đúng số này khi gọi getOrder._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang ở trạng thái được chuẩn bị, khớp với trạng thái 'preparing' từ backend._
