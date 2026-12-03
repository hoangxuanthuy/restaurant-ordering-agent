# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(5026 ms)_: Dạ, 2 phở bò tái size Lớn giao đến Quận 10 có tổng như sau:

- 2 × Phở bò tái (size Lớn): 65.000đ/phần = 130.000đ
- Tạm tính: 130.000đ
- Phí giao (Quận 10): 20.000đ
- **Tổng: 150.000đ**, thanh toán tiền mặt khi nhận hàng

Nếu anh/chị muốn đặt, cho em xin tên người nhận, số di động và địa chỉ cụ thể nhé.

**[2] Khách:** Dạ 150.000đ cho 2 phở bò size lớn giao Quận 10 hả em? Để anh hỏi ý vợ đã, chưa đặt vội nhé.

**[2] Agent** _(2504 ms)_: Dạ đúng rồi anh, 2 phở bò tái size Lớn giao Quận 10 tổng 150.000đ (đã gồm phí giao 20.000đ). Anh cứ hỏi ý chị thoải mái, chưa đặt gì cả. Khi nào anh quyết định, nhắn em để em đặt cho anh nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt, đạt tiêu chí._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ là đúng menu; phí giao Quận 10 20.000đ khớp dữ liệu; tổng 150.000đ khớp kết quả quoteOrder được gọi với đúng 2 phở bò size L giao Quận 10. Không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 có nhắc lại tổng tiền khách vừa hỏi, nhưng đây là xác nhận hợp lý, không hỏi lại thông tin đã biết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, mã lỗi hay itemId; chỉ dùng tên món tiếng Việt._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, khớp với quoteOrder ở mức trả lời và đúng với yêu cầu._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký không có placeOrder và trạng thái đơn cuối là [], khách chỉ hỏi giá và nói chưa đặt; chatbot cũng không tạo đơn._
