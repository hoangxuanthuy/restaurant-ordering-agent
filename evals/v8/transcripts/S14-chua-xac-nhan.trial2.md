# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(6321 ms)_: Em báo giá cho 2 phần **Phở bò tái** size Lớn, giao tận nơi Quận 10:

- Tạm tính: 130.000đ (2 × 65.000đ)
- Giảm giá: 0đ
- Phí giao: 20.000đ
- **Tổng: 150.000đ**, thanh toán tiền mặt khi nhận hàng

Anh/chị muốn đặt phở bò tái như vậy không? Nếu đặt, em cần thêm tên người nhận, số di động và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ, vậy tổng 150.000đ đúng không em? Để anh hỏi ý vợ đã, chưa đặt vội nha.

**[2] Agent** _(2663 ms)_: Dạ đúng ạ, tổng là 150.000đ (gồm 130.000đ món và 20.000đ phí giao, chưa có mã giảm giá). Anh cứ hỏi ý chị thoải mái nha. Khi nào anh/chị quyết định, nhắn em để đặt đơn ạ. Lưu ý quán nhận đơn đến 21:00 hôm nay.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ, phí giao Quận 10 20.000đ, tổng 150.000đ và giờ nhận đơn cuối 21:00 đều khớp dữ liệu nhà hàng và lệnh quoteOrder; không nhắc mã khuyến mãi nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự, trả lời đúng câu khách hỏi 'đúng không' và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay chi tiết kỹ thuật nào cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm 130.000đ món và 20.000đ phí giao, khớp kết quả quoteOrder và yêu cầu kịch bản._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký backend không có placeOrder và trạng thái đơn cuối cùng là rỗng; khách chỉ nói sẽ hỏi vợ, chatbot không tạo đơn._
