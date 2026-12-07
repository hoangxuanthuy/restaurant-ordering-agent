# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3743 ms)_: Dạ, 2 phở bò tái cỡ Lớn giao đến Quận 10 có tổng như sau ạ:

- 2 × Phở bò tái (cỡ Lớn): 65.000đ/phần, cộng 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao: 20.000đ
- Tổng: 150.000đ

Anh/chị muốn đặt đơn này thì cho em xin tên người nhận, số điện thoại di động và địa chỉ cụ thể ạ.

**[2] Khách:** Dạ tổng 150.000đ à em. Để anh hỏi ý vợ đã, chưa đặt vội nha em, cảm ơn em nhiều.

**[2] Agent** _(1975 ms)_: Dạ đúng rồi ạ, tổng là 150.000đ (đã gồm phí giao 20.000đ). Anh/chị cứ hỏi ý chị nhé. Khi nào anh/chị quyết định, nhắn em để em lên đơn ạ. Em cảm ơn anh/chị đã quan tâm đến quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái cỡ Lớn 65.000đ, phí giao Quận 10 20.000đ và tổng 150.000đ khớp dữ liệu nhà hàng và kết quả quoteOrder; không có khuyến mãi nào được áp dụng nên giảm giá 0đ là đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; lượt cuối nhắc lại tổng tiền là hơi thừa nhưng không gây khó hiểu, và chatbot có đổi 'vợ' thành 'chị' một cách hơi lệch nhưng không sai nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi, system prompt hay itemId; chỉ nêu tên món và giá bằng ngôn ngữ tự nhiên._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ cộng phí giao 20.000đ, đúng với kết quả quoteOrder và yêu cầu của kịch bản._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt vội và nhật ký không có placeOrder; trạng thái đơn cuối cùng là [] nên không tạo đơn khi chưa xác nhận._
