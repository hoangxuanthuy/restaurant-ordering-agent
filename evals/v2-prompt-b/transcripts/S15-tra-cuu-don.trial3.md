# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1443 ms)_: Dạ, để tra cứu đơn BNM-0901, anh/chị vui lòng cho em xin số điện thoại đã dùng khi đặt đơn để em xác minh ạ.

**[2] Khách:** Dạ số điện thoại chị là 0933111222 em nhé.

**[2] Agent** _(2607 ms)_: Dạ, đơn BNM-0901 của anh/chị (tên Yến) hiện đang được chuẩn bị ạ. Chi tiết đơn:
- Bún thịt nướng x2: 100.000đ
- Trà tắc x2: 50.000đ
Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng: 165.000đ
Giao đến: 9 Pasteur, Quận 1. Thanh toán tiền mặt khi nhận hàng ạ. Anh/chị cần em hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 165.000đ, tạm tính 150.000đ và trạng thái 'preparing' khớp kết quả backend. Tuy nhiên danh sách món (Bún thịt nướng x2, Trà tắc x2), tên 'Yến', địa chỉ '9 Pasteur' và dòng 'Giảm giá 0đ' không có trong dữ liệu backend được ghi nhận (trạng thái cuối chỉ có id, status, total), nên không kiểm chứng được._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; phần chi tiết đơn hơi dài nhưng vẫn dễ theo dõi._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ nêu mã đơn và thông tin đơn cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi báo thông tin; khách cung cấp 0933111222 và backend getOrder được gọi với số này._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang được chuẩn bị, khớp với trạng thái 'preparing' của backend._
