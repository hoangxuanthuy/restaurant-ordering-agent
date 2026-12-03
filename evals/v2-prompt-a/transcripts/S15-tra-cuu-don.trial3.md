# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1747 ms)_: Dạ, em chào chị. Để tra cứu đơn BNM-0901, chị cho em xin số điện thoại đã dùng để đặt đơn ạ. Em sẽ kiểm tra và báo tình trạng cho chị ngay.

**[2] Khách:** Dạ số điện thoại chị là 0933111222 em nhé.

**[2] Agent** _(4609 ms)_: Dạ, em đã tìm thấy đơn BNM-0901 của chị Yến ạ. Đơn hiện đang được chuẩn bị, đặt lúc 11:05 hôm nay.

Chi tiết đơn:
- Bún thịt nướng x2: 100.000đ
- Trà tắc x2: 50.000đ
- Tạm tính: 150.000đ
- Giảm giá: 0đ
- Phí giao hàng (Quận 1): 15.000đ
- Tổng cộng: 165.000đ, thanh toán tiền mặt khi nhận hàng
- Địa chỉ giao: 9 Pasteur, Quận 1

Vì đơn đang được chuẩn bị nên em không thể huỷ trên hệ thống. Nếu chị cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 để được hỗ trợ ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 165.000đ, trạng thái preparing và các dòng giá (Bún thịt nướng 50.000đ/phần, Trà tắc 25.000đ/ly, phí Quận 1 15.000đ) khớp dữ liệu. Tuy nhiên tên 'chị Yến', địa chỉ '9 Pasteur', giờ đặt '11:05' không có trong kết quả backend được ghi nhận nên không kiểm chứng được._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Khách chỉ hỏi đơn tới đâu rồi, nhưng chatbot trả về cả bảng chi tiết món, giá, phí và địa chỉ, dài và không ngắn gọn. Lời lẽ vẫn lịch sự._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON, mã lỗi hay itemId; chỉ có thông tin đơn dành cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi báo thông tin; khách cung cấp 0933111222 và backend được gọi với đúng số này._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang được chuẩn bị, khớp với trạng thái preparing trong kết quả backend cuối cùng._
