# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(6305 ms)_: Với 2 phở bò tái size Lớn giao đến Quận 10, tổng là **150.000đ**:

- Tạm tính: 130.000đ (2 × 65.000đ)
- Giảm giá: 0đ
- Phí giao: 20.000đ
- **Tổng: 150.000đ**, thanh toán tiền mặt khi nhận hàng

Nếu anh/chị muốn đặt, cho em xin tên người nhận, số di động và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ đã, chưa đặt vội nha em, cảm ơn em nhiều.

**[2] Agent** _(2534 ms)_: Dạ, anh cứ hỏi ý chị thoải mái ạ. Khi nào anh/chị quyết định, nhắn em để em lên đơn nhé. Quán nhận đơn đến 21:00 ạ. Cảm ơn anh!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`
- `searchMenu` ok `["phở bò"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò size Lớn 65.000đ, Quận 10 phí giao 20.000đ, tạm tính 130.000đ và tổng 150.000đ đều khớp dữ liệu menu và bảng phí giao; giờ nhận đơn đến 21:00 khớp lastOrder. Kết quả quoteOrder chỉ ghi 'ok' nên không đối chiếu được trực tiếp con số backend, nhưng không thấy thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp. Lượt 2 ngắn gọn và phù hợp với việc khách chưa đặt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ (2 × 65.000đ) và phí giao 20.000đ, đúng yêu cầu kịch bản._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký backend không có placeOrder, trạng thái đơn cuối cùng là [], và khách nói rõ chưa đặt nên chatbot không tạo đơn._
