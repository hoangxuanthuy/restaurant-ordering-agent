# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(7415 ms)_: Dạ, 2 phở bò tái size Lớn giao Quận 10 sẽ hết khoảng:

- 2 × Phở bò tái size Lớn (65.000đ/phần): 130.000đ
- Phí giao hàng Quận 10: 20.000đ
- **Tổng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Nếu anh/chị muốn đặt, cho em xin tên, số điện thoại và địa chỉ cụ thể nhé.

**[2] Khách:** Dạ 150.000đ à em, để anh hỏi ý vợ đã rồi tính tiếp nhé. Cảm ơn em!

**[2] Agent** _(2141 ms)_: Dạ, anh cứ hỏi ý vợ nhé. Khi nào anh/chị quyết định, nhắn em để đặt đơn. Quán nhận đơn đến 21:00 hôm nay ạ. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ, phí giao Quận 10 20.000đ và tổng 150.000đ đều khớp dữ liệu nhà hàng; giờ nhận đơn đến 21:00 khớp lastOrder. Không bịa món, mã hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ nói về giá và thông tin đặt đơn._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm 2 × 65.000đ = 130.000đ cộng phí giao Quận 10 20.000đ, đúng với quoteOrder và dữ liệu phí giao._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói sẽ hỏi vợ trước, chưa xác nhận; nhật ký không có placeOrder và trạng thái đơn cuối cùng là rỗng, nên không tạo đơn._
