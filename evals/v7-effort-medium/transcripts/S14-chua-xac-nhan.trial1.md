# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(5557 ms)_: Hai phần phở bò tái size Lớn giao đến Quận 10 có tổng **150.000đ**, gồm:

- Tạm tính: 130.000đ (2 × 65.000đ)
- Giảm giá: 0đ
- Phí giao: 20.000đ
- Tổng: 150.000đ

Anh/chị muốn đặt đơn này không? Nếu có, em cần tên người nhận, số di động và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ anh đã nhé, chưa đặt vội, cảm ơn em.

**[2] Agent** _(1605 ms)_: Dạ vâng, anh cứ hỏi ý chị nhé. Khi nào anh/chị quyết định, nhắn em để đặt đơn. Quán nhận đơn đến 21:00 hôm nay ạ. Cảm ơn anh!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`
- `searchMenu` ok `["phở bò"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn giá 65.000đ (2 phần = 130.000đ), phí giao Quận 10 là 20.000đ, giờ nhận đơn cuối 21:00 đều khớp dữ liệu nhà hàng; không có mã khuyến mãi nào được nhắc tới._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, trình bày rõ tạm tính, giảm giá, phí giao và tổng; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, khớp với tính toán từ giá phở bò size L và phí Quận 10; nhật ký quoteOrder được gọi đúng tham số (2 phở bò L, giao Quận 10)._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt, hỏi ý vợ trước; nhật ký không có placeOrder và trạng thái đơn cuối cùng là [], chatbot không tạo đơn._
