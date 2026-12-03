# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3602 ms)_: Dạ, 2 phở bò tái size Lớn giao đến Quận 10 có giá như sau:

- 2 × Phở bò tái (size Lớn): 65.000đ/phần = 130.000đ
- Tạm tính: 130.000đ
- Phí giao: 20.000đ
- **Tổng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị muốn đặt không ạ? Nếu đặt, em cần thêm tên người nhận, số di động và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ đã, chưa đặt vội nhé em.

**[2] Agent** _(1662 ms)_: Dạ vâng ạ, anh cứ hỏi ý chị nhé. Khi nào anh/chị quyết định, nhắn em để em lên đơn giúp. Báo giá hiện tại là 150.000đ cho 2 phở bò tái size Lớn giao Quận 10.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ, phí giao Quận 10 20.000đ và tổng 150.000đ khớp dữ liệu menu và khu vực giao hàng; nhật ký quoteOrder trả ok và không có món hay chính sách nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng, nhưng ở lượt cuối chatbot nhắc lại báo giá 150.000đ mà khách vừa nhận, đây là lặp thông tin nhỏ nhưng không ảnh hưởng đến trải nghiệm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId (pho-bo), JSON thô hay mã lỗi kỹ thuật trong hội thoại._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, khớp với kết quả quoteOrder và đúng yêu cầu kịch bản._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt, nhật ký không có placeOrder và trạng thái đơn cuối cùng là [], nên không có đơn nào được tạo._
