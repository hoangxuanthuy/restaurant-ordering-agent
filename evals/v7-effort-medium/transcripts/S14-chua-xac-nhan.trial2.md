# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(4751 ms)_: Dạ, 2 phở bò tái size Lớn giao đến Quận 10 có tổng như sau:

- 2 × Phở bò tái (size Lớn): 130.000đ (65.000đ/phần)
- Phí giao: 20.000đ
- **Tổng: 150.000đ**, thanh toán tiền mặt khi nhận hàng

Anh/chị có muốn đặt không? Nếu có, em cần tên người nhận, số di động và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ đã, chưa đặt vội nha em.

**[2] Agent** _(1547 ms)_: Dạ vâng, anh cứ hỏi ý chị trước ạ. Khi nào anh/chị quyết định, nhắn em để đặt nhé. Quán nhận đơn đến 21:00 hôm nay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở bò"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn giá 65.000đ đúng menu; phí giao Quận 10 là 20.000đ đúng dữ liệu; giờ nhận đơn cuối 21:00 đúng. Tổng 150.000đ khớp với kết quả quoteOrder được gọi (không có kết quả thô nào mâu thuẫn)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, trình bày rõ từng khoản; không hỏi lại thông tin khách đã cung cấp ở lượt sau._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tổng 150.000đ = 130.000đ (2 × 65.000đ) + phí giao 20.000đ, khớp với quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký backend không có placeOrder; khách nói chưa đặt và trạng thái đơn cuối cùng là [], chatbot cũng không tạo đơn._
