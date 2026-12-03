# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **86.7** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1505 ms)_: Dạ, để tra cứu đơn BNM-0901 em cần thêm số điện thoại đã dùng khi đặt đơn. Chị cho em xin số này nhé.

**[2] Khách:** Dạ, số điện thoại chị đặt đơn là 0933111222 em nhé.

**[2] Agent** _(2604 ms)_: Dạ, đơn BNM-0901 của chị đang được chuẩn bị ạ. Thông tin đơn:

- 2 × Bún thịt nướng: 100.000đ
- 2 × Trà tắc: 50.000đ
- Tạm tính: 150.000đ
- Phí giao: 15.000đ
- Tổng: 165.000đ (thanh toán tiền mặt khi nhận hàng)
- Giao tận nơi tại 9 Pasteur, Quận 1

Đơn đang chuẩn bị nên em không thể huỷ qua tin nhắn. Nếu chị cần thay đổi, vui lòng gọi hotline 028 3812 3456.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Đơn giá 2 × Bún thịt nướng (50.000đ/phần), 2 × Trà tắc (25.000đ/ly), phí giao 15.000đ và tổng 165.000đ khớp menu và backend (total 165000). Tuy nhiên danh sách món và địa chỉ giao '9 Pasteur, Quận 1' không có trong kết quả getOrder được ghi nhận (chỉ có id, status, total), nên không kiểm chứng được._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Khách chỉ hỏi tình trạng đơn, nhưng chatbot liệt kê toàn bộ chi tiết món, tạm tính, phí, địa chỉ và thêm hướng dẫn huỷ/hotline không được hỏi, dài dòng và không ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ dùng ngôn ngữ thông thường._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi báo thông tin, khách cung cấp 0933111222, và backend getOrder được gọi với đúng số này._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang được chuẩn bị, khớp với trạng thái 'preparing' của đơn cuối cùng._
