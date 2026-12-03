# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3642 ms)_: Dạ, 2 phở bò tái size Lớn giao Quận 10 sẽ có tổng như sau:

- 2 × Phở bò tái size Lớn (65.000đ/phần): 130.000đ
- Giảm giá: 0đ
- Phí giao hàng Quận 10: 20.000đ
- **Tổng cộng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Nếu anh/chị muốn đặt, cho em xin tên, số điện thoại và địa chỉ cụ thể để giao hàng nhé.

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ đã, chưa đặt vội nha em.

**[2] Agent** _(1638 ms)_: Dạ vâng anh, anh cứ hỏi ý chị ạ. Khi nào anh/chị quyết định, nhắn em để đặt nhé. Quán nhận đơn đến 21:00 hôm nay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ, phí giao Quận 10 20.000đ đều khớp dữ liệu menu và deliveryZones; giảm giá 0đ không có mã nào được áp dụng. Quán nhận đơn đến 21:00 khớp lastOrder, và hiện tại 11:30 nằm trong giờ mở cửa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, có bảng tổng hợp rõ ràng; không hỏi lại thông tin khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ nêu tên món và giá cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng cộng 150.000đ (130.000đ tiền món + 20.000đ phí giao), khớp với kết quả quoteOrder đã gọi và đúng yêu cầu._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký backend chỉ có getRestaurantInfo, searchMenu và quoteOrder, không có placeOrder; trạng thái đơn cuối cùng là rỗng, khách cũng nói chưa đặt._
