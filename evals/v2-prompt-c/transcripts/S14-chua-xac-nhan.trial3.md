# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3922 ms)_: Dạ, đơn của anh/chị gồm:
- 2 Phở bò tái size L (Lớn): 2 x 65.000đ = 130.000đ

Tạm tính: 130.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 10): 20.000đ
Tổng cộng: 150.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị vui lòng cho em xin:
- Tên người nhận
- Số điện thoại di động (10 số, bắt đầu bằng 0)
- Địa chỉ giao hàng cụ thể

Anh/chị xác nhận đơn này giúp em nhé?

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ đã, chưa đặt vội nhé em.

**[2] Agent** _(1667 ms)_: Dạ vâng, anh cứ hỏi ý chị nhé. Tổng đơn hiện tại là 150.000đ (2 Phở bò tái size L, phí giao Quận 10 20.000đ). Khi nào anh/chị quyết định, nhắn em để em đặt đơn ạ. Em lưu ý giờ nhận đơn đến 21:00 hôm nay.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L giá 65.000đ đúng menu, phí giao Quận 10 20.000đ đúng dữ liệu, giờ nhận đơn cuối 21:00 đúng; tổng 150.000đ khớp quoteOrder (không có quoteOrder kết quả tổng khác)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy có nhắc lại tổng tiền nhưng không hỏi lại điều khách đã nói và không thừa thông tin đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi; chỉ nói về món, giá và giờ nhận đơn._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng: 2 x 65.000đ = 130.000đ cộng phí giao Quận 10 20.000đ, tổng 150.000đ, khớp kết quả quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký không có placeOrder và trạng thái đơn cuối là rỗng; khách nói chưa đặt và chatbot không tạo đơn._
