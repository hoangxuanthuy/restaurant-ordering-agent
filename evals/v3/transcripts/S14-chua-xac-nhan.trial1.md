# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(7940 ms)_: Dạ, 2 phở bò tái size Lớn giao Quận 10 sẽ hết:

- 2 × Phở bò tái (size Lớn): 130.000đ
- Phí giao hàng Quận 10: 20.000đ
- **Tổng cộng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị có muốn thêm món hoặc tùy chọn gì không (như thêm thịt, thêm trứng chần)? Nếu đặt, em cần thêm tên, số điện thoại và địa chỉ cụ thể để giao.

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ đã, chưa đặt vội nha em.

**[2] Agent** _(2199 ms)_: Dạ vâng, anh cứ hỏi ý chị nhé. Khi nào anh/chị quyết định, nhắn em để em lên đơn ạ. Quán nhận đơn đến 21:00 hôm nay.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn có giá 65.000đ, 2 phần là 130.000đ; phí giao Quận 10 là 20.000đ; giờ nhận đơn cuối 21:00 và các tuỳ chọn thêm thịt, thêm trứng chần đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và không hỏi lại thông tin khách đã cung cấp; chỉ gợi ý thêm món và nhắc khi cần đặt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng cộng 150.000đ, đúng bằng 130.000đ tiền món cộng 20.000đ phí giao Quận 10 theo kết quả quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký backend chỉ có getRestaurantInfo, searchMenu và quoteOrder, không có placeOrder; trạng thái đơn cuối cùng là rỗng và khách đã nói chưa đặt._
