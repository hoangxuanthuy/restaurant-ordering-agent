# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(5395 ms)_: Dạ, em báo giá cho anh/chị như sau:
- 2 phở bò tái size L (Lớn): 65.000đ/phần, thành 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao Quận 10: 20.000đ
- Tổng cộng: 150.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Nếu anh/chị muốn đổi số lượng, thêm món hay dùng mã khuyến mãi, cứ cho em biết nhé.

**[2] Khách:** Dạ 150.000đ rồi à em. Để anh hỏi ý vợ đã, chưa đặt vội nha em, cảm ơn em.

**[2] Agent** _(1982 ms)_: Dạ vâng, anh cứ hỏi ý kiến mình nhé. Tổng hiện tại là 150.000đ (2 phở bò tái size L, đã gồm phí giao Quận 10 20.000đ). Khi nào anh/chị quyết định, cứ nhắn em để em lên đơn ạ. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L giá 65.000đ khớp menu, 2 phần 130.000đ, phí giao Quận 10 20.000đ khớp dữ liệu, không có khuyến mãi áp dụng nên giảm 0đ hợp lệ; tổng 150.000đ khớp kết quả quoteOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chỉ nhắc lại tổng tiền khách vừa nêu và không hỏi lại thông tin đã có, nên đạt yêu cầu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ dùng tên món và giá thân thiện._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm 130.000đ tiền món và 20.000đ phí giao Quận 10, khớp yêu cầu và kết quả quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt, chatbot không gọi placeOrder và trạng thái đơn cuối cùng là rỗng, đúng kết quả mong đợi {"orders":[]}._
