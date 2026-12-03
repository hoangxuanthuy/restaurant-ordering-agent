# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(7120 ms)_: Dạ, 2 phở bò tái size Lớn giao Quận 10 hết **150.000đ**, gồm:

- Tạm tính: 130.000đ (65.000đ/phần)
- Phí giao: 20.000đ
- Giảm giá: 0đ

Anh/chị muốn đặt đơn này không ạ? Nếu có, em cần tên người nhận, số điện thoại di động và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ 150k à em. Để anh hỏi ý vợ đã, chưa đặt vội nha em, cảm ơn em.

**[2] Agent** _(1965 ms)_: Dạ vâng, anh cứ hỏi ý chị ạ. Anh cần đặt thì nhắn em nhé. Cảm ơn anh đã quan tâm đến quán Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`
- `searchMenu` ok `["phở bò"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn giá 65.000đ đúng menu, phí giao Quận 10 là 20.000đ đúng bảng khu vực giao hàng, và không có khuyến mãi nào được áp dụng nên giảm giá 0đ là đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không lặp lại thông tin thừa; sau khi khách từ chối đặt, chatbot kết thúc ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Trong hội thoại không có tên tool, JSON thô, itemId hay mã lỗi kỹ thuật nào được lộ cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, khớp với kết quả quoteOrder cho 2 phở bò size L giao Quận 10._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký backend chỉ có getRestaurantInfo, getMenu, quoteOrder và searchMenu, không có placeOrder; trạng thái đơn cuối cùng là rỗng, khớp kết quả mong đợi._
