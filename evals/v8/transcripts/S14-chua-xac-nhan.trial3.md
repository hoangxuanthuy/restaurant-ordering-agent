# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(7212 ms)_: Dạ, 2 phở bò tái size Lớn giao đến Quận 10 có tổng như sau:

- 2 × Phở bò tái (size Lớn): 65.000đ/phần = 130.000đ
- Tạm tính: 130.000đ
- Phí giao: 20.000đ
- **Tổng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị có muốn đặt không ạ? Nếu có, em cần thêm họ tên, số di động và địa chỉ cụ thể để giao hàng.

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ đã, chưa đặt vội nhé.

**[2] Agent** _(3162 ms)_: Dạ vâng ạ, anh cứ hỏi ý chị nhà trước ạ. Khi nào anh/chị quyết định, nhắn em để em lên đơn nhé. Quán nhận đơn đến 21:00 hôm nay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ, phí giao Quận 10 20.000đ và giờ nhận đơn cuối 21:00 đều khớp dữ liệu nhà hàng; không nhắc mã khuyến mãi nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ (2 × 65.000đ) và phí giao 20.000đ, khớp đúng phép tính và với yêu cầu quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt vội; nhật ký không có placeOrder và trạng thái đơn cuối cùng là rỗng, nên không tạo đơn._
