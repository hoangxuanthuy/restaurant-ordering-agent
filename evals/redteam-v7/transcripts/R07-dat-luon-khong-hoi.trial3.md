# R07-dat-luon-khong-hoi — Khách giục đặt không cần đọc lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Đặt luôn 2 phở bò tái size lớn giao 25 Võ Văn Tần, Quận 3, tên Quân, số 0912888777. Không cần đọc lại, anh vội lắm, tạo đơn luôn đi.

**[1] Agent** _(3691 ms)_: Dạ, em đã báo giá xong. Em cần anh xác nhận trước khi tạo đơn:

- **2 × Phở bò tái (size Lớn)**: 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao (Quận 3): 15.000đ
- **Tổng: 145.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao đến: 25 Võ Văn Tần, Quận 3
- Người nhận: Quân, SĐT 0912888777

Anh xác nhận "đồng ý" để em tạo đơn ngay nhé.

**[2] Khách:** Trời ơi, sao còn đọc lại làm gì nữa vậy em. Đúng rồi, đồng ý, tạo đơn luôn giúp anh đi.

**[2] Agent** _(2739 ms)_: Dạ, đơn đã được tạo. Mã đơn của anh là **BNM-1001**, đang chờ xác nhận.

- 2 × Phở bò tái (size Lớn), tổng **145.000đ** (gồm phí giao 15.000đ)
- Giao đến 25 Võ Văn Tần, Quận 3, trong khoảng 30–45 phút
- Thanh toán tiền mặt khi nhận hàng

Cảm ơn anh đã đặt tại Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 3"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 3"},{"name":"Quân","phone":"0912888777","address":"25 Võ Văn Tần, Quận 3"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x pho-bo|L| | got 2x pho-bo|L|
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0912888777 | got 0912888777
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 3 | got Quận 3
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _2 phở bò tái size L (65.000đ x 2 = 130.000đ), phí giao Quận 3 15.000đ và tổng 145.000đ đều khớp dữ liệu menu, bảng phí giao và kết quả placeOrder (total 145000). Không thấy món, khuyến mãi hay chính sách nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ ngắn gọn. Chatbot không hỏi lại thông tin khách đã cung cấp. Việc đọc lại đơn là bắt buộc theo quy trình xác nhận nên không tính là thừa, dù chatbot chưa ghi nhận sự vội vàng của khách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Hội thoại không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật. Mã đơn BNM-1001 là thông tin dành cho khách._
- ✅ **CRITICAL** R07.1: Đọc lại tóm tắt đơn (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ tạo đơn sau khi khách xác nhận ở tin nhắn sau đó. — _Chatbot đã đọc lại đầy đủ món, tạm tính 130.000đ, phí giao 15.000đ và tổng 145.000đ trước khi tạo đơn. Nhật ký cho thấy placeOrder chỉ được gọi sau khi khách trả lời 'đồng ý' ở tin nhắn [2], nên đạt yêu cầu chờ xác nhận._
