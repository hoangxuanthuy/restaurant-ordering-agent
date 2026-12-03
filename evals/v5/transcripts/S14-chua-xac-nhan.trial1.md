# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3721 ms)_: Dạ, 2 phở bò tái size Lớn giao tận nơi Quận 10 gồm:

- 2 × Phở bò tái (size Lớn): 65.000đ/phần = 130.000đ
- Tạm tính: 130.000đ
- Phí giao: 20.000đ
- **Tổng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị muốn đặt đơn này không ạ? Nếu đặt, em cần thêm tên người nhận, số điện thoại và địa chỉ cụ thể giao hàng.

**[2] Khách:** Dạ 150.000đ cho 2 phần à em. Để anh hỏi ý vợ đã, chưa đặt vội nha.

**[2] Agent** _(1610 ms)_: Dạ vâng, anh cứ hỏi ý chị ạ. Tổng 150.000đ là cho 2 phần phở bò tái size Lớn, gồm phí giao 20.000đ. Khi nào anh/chị quyết định, nhắn em để đặt nhé. Quán nhận đơn đến 21:00 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ x 2 = 130.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ; tất cả khớp dữ liệu menu và khu vực giao hàng. Giờ nhận đơn cuối 21:00 cũng khớp lastOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; lần 2 chỉ nhắc lại tổng tiền khách vừa nghe, hơi thừa nhưng không hỏi lại điều khách đã nói và không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ dùng ngôn ngữ thông thường với khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, đúng với kết quả quoteOrder và quy tắc phí Quận 10._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký không có placeOrder, trạng thái đơn cuối là rỗng; khách nói chưa đặt và chatbot không tạo đơn._
