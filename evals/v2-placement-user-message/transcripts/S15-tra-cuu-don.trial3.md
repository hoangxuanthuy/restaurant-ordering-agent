# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2300 ms)_: Dạ chị cho em xin số điện thoại đã dùng để đặt đơn BNM-0901 để em kiểm tra giúp chị ạ.

**[2] Khách:** Dạ số điện thoại của chị là 0933111222 em nhé.

**[2] Agent** _(3493 ms)_: Dạ em đã kiểm tra được đơn BNM-0901 của chị ạ. Đơn đang được chuẩn bị. Chi tiết:
- Bún thịt nướng x2: 100.000đ
- Trà tắc x2: 50.000đ
Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng: 165.000đ
Giao đến: 9 Pasteur, Quận 1. Thanh toán tiền mặt khi nhận hàng ạ. Chị cần em hỗ trợ thêm gì không ạ?

**[3] Khách:** Dạ cảm ơn em nhiều nha. Vậy đơn đang được chuẩn bị rồi, em giúp chị ghi nhận địa chỉ giao là 9 Pasteur đúng không ạ?

**[3] Agent** _(2964 ms)_: Dạ đúng rồi ạ, đơn BNM-0901 đang ghi địa chỉ giao là 9 Pasteur, Quận 1. Nếu chị cần đổi địa chỉ giao khi đơn đang được chuẩn bị, chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ kịp thời ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Đơn giá món (Bún thịt nướng 50.000đ, Trà tắc 25.000đ), phí giao Quận 1 15.000đ và tổng 165.000đ khớp menu và backend. Tuy nhiên kết quả getOrder chỉ có mã đơn, trạng thái và tổng tiền; danh sách món và địa chỉ giao 9 Pasteur không có trong dữ liệu backend được ghi nhận nên không kiểm chứng được._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, câu trả lời ngắn gọn và rõ ràng, có gợi ý hotline khi cần đổi địa chỉ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi kỹ thuật hay itemId cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại trước, khách cung cấp 0933111222 và chatbot dùng đúng số này cùng mã đơn để tra cứu._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Trạng thái backend là 'preparing' và chatbot báo đơn BNM-0901 đang được chuẩn bị, khớp đúng._
