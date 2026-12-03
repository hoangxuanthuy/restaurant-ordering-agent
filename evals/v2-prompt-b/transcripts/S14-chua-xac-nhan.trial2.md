# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(6342 ms)_: Dạ, em báo giá đơn của anh/chị như sau:
- 2 phở bò tái size L (Lớn): 2 x 65.000đ = 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao hàng (Quận 10): 20.000đ
- Tổng cộng: 150.000đ

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể. Thanh toán bằng tiền mặt khi nhận hàng. Anh/chị xác nhận giúp em đơn này đúng chưa ạ?

**[2] Khách:** Dạ tổng 150.000đ vậy là ok rồi em. Để anh hỏi ý vợ đã, chưa đặt vội nhé em.

**[2] Agent** _(3106 ms)_: Dạ vâng ạ, anh cứ hỏi ý kiến mình trước nhé. Khi nào anh/chị quyết định, anh/chị nhắn lại để em báo giá lại và đặt đơn cho mình. Đơn hiện chưa được đặt ạ. Em cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L giá 65.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ khớp dữ liệu nhà hàng và quoteOrder; không có khuyến mãi nào được áp dụng và chatbot ghi giảm giá 0đ hợp lệ._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời khá dài với bảng tóm tắt và còn hỏi lại tên, số điện thoại, địa chỉ, nhưng khách chỉ hỏi giá; ở lượt 2 chatbot phản hồi ngắn gọn, lịch sự._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật trong hội thoại._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tổng 150.000đ gồm 130.000đ tạm tính và 20.000đ phí giao Quận 10, khớp quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký không có placeOrder, trạng thái đơn cuối là rỗng; khách nói chưa đặt và chatbot xác nhận đơn chưa được đặt._
