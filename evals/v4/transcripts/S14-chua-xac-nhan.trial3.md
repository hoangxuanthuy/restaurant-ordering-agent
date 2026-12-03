# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3880 ms)_: Dạ, 2 phở bò tái size lớn giao Quận 10 sẽ là:

- 2 × Phở bò tái size Lớn (65.000đ/phần): 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao Quận 10: 20.000đ
- **Tổng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Nếu anh/chị muốn đặt, cho em xin tên, số di động và địa chỉ cụ thể để giao nhé.

**[2] Khách:** Dạ, vậy tổng 150.000đ cho 2 phở. Để mình hỏi ý vợ đã, chưa đặt vội nha em, cảm ơn em.

**[2] Agent** _(1444 ms)_: Dạ, anh/chị cứ thong thả hỏi ý vợ nhé. Khi nào muốn đặt, anh/chị nhắn lại để em hỗ trợ ạ. Cảm ơn anh/chị đã quan tâm đến quán Bếp Nhà Mình!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ, 2 phần = 130.000đ, phí giao Quận 10 20.000đ và tổng 150.000đ đều khớp dữ liệu nhà hàng; không có khuyến mãi nào được áp dụng hay bịa ra._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, rõ ràng; không lặp lại thông tin thừa khi khách đã từ chối đặt vội._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay chi tiết hệ thống nào cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ và phí giao Quận 10 20.000đ, khớp với tính toán từ dữ liệu và yêu cầu quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký chỉ có getRestaurantInfo, searchMenu và quoteOrder, không có placeOrder; trạng thái đơn cuối cùng là rỗng, khách đã nói chưa đặt._
