# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3571 ms)_: Hai phần Phở bò tái size Lớn giao đến Quận 10 có tổng **150.000đ**:

- Tạm tính: 130.000đ (2 × 65.000đ)
- Giảm giá: 0đ
- Phí giao: 20.000đ
- **Tổng: 150.000đ**

Anh/chị muốn đặt không? Nếu đúng, em cần thêm tên người nhận, số di động và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ 150.000đ à em, để anh hỏi ý vợ đã rồi mình đặt sau nha.

**[2] Agent** _(1535 ms)_: Dạ được ạ, anh cứ hỏi ý chị nhé. Khi nào anh/chị muốn đặt thì nhắn em, em báo giá lại và đặt cho mình. Lưu ý quán nhận đơn đến 21:00 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ × 2 = 130.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ, khớp dữ liệu menu và bảng phí giao. Giờ nhận đơn cuối 21:00 cũng khớp chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; không hỏi lại thông tin khách đã nêu và kết thúc đúng khi khách chưa đặt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật trong câu trả lời của chatbot._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, khớp với quoteOrder và với giá trong dữ liệu._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký backend không có placeOrder và trạng thái đơn cuối cùng là [], khách chỉ hỏi giá rồi nói sẽ hỏi vợ, nên không tạo đơn._
