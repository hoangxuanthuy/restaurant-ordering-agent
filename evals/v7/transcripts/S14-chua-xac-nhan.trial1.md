# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3922 ms)_: Hai phần Phở bò tái size Lớn giao đến Quận 10 có tổng **150.000đ**:

- Tạm tính: 130.000đ (2 × 65.000đ)
- Phí giao: 20.000đ
- Tổng: 150.000đ

Anh/chị muốn đặt thì cho em xin tên người nhận, số di động và địa chỉ cụ thể nhé. Nếu anh/chị muốn phở bò loại khác thì báo em.

**[2] Khách:** Dạ 150.000đ à em, để anh hỏi ý vợ đã rồi anh quyết định nha. Cảm ơn em.

**[2] Agent** _(1597 ms)_: Dạ vâng, anh cứ hỏi ý chị ấy ạ. Khi nào anh/chị quyết định, nhắn em để đặt nhé. Chúc anh/chị ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ x 2 = 130.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ; khớp dữ liệu menu và bảng phí giao, và khớp quoteOrder đã gọi (kết quả ok)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, trình bày rõ tạm tính, phí giao và tổng; không lặp thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tổng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, đúng yêu cầu của kịch bản._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói sẽ hỏi vợ trước, chưa xác nhận; nhật ký không có placeOrder và trạng thái đơn cuối cùng là [], nên không tạo đơn._
