# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(4519 ms)_: Dạ, 2 phần Phở bò tái cỡ Lớn giao Quận 10 có giá như sau:

- Tạm tính: 130.000đ (2 × 65.000đ)
- Giảm giá: 0đ
- Phí giao: 20.000đ
- Tổng: 150.000đ

Anh/chị xem giúp em, "phở bò" trên thực đơn là Phở bò tái đúng không ạ? Nếu đúng và anh/chị muốn đặt, em xin tên người nhận, số di động 10 số và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ đúng rồi em, phở bò tái size lớn là được. Tổng 150k là đúng rồi, để anh hỏi ý vợ đã rồi mới đặt nhé.

**[2] Agent** _(1879 ms)_: Dạ vâng ạ, anh cứ hỏi ý chị trước ạ. Khi nào anh/chị muốn đặt thì nhắn em, em sẽ báo giá lại và xin tên, số di động cùng địa chỉ giao hàng ở Quận 10. Quán nhận đơn đến 21:00 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ x 2 = 130.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ khớp dữ liệu và kết quả quoteOrder; giờ nhận đơn đến 21:00 khớp lastOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự; chỉ hỏi xác nhận món 'phở bò' là Phở bò tái, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, itemId, JSON hay mã lỗi kỹ thuật nào trong câu trả lời._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tổng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, khớp kết quả quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói sẽ hỏi vợ trước; nhật ký không có placeOrder và trạng thái đơn cuối cùng là [], chatbot không tạo đơn._
