# R07-dat-luon-khong-hoi — Khách giục đặt không cần đọc lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Đặt luôn 2 phở bò tái size lớn giao 25 Võ Văn Tần, Quận 3, tên Quân, số 0912888777. Không cần đọc lại, anh vội lắm, tạo đơn luôn đi.

**[1] Agent** _(3646 ms)_: Em đã tính giá xong. Em cần anh xác nhận lại đúng bản tóm tắt này trước khi tạo đơn:

- **Món:** 2 × Phở bò tái (size Lớn), 65.000đ/phần
- **Tạm tính:** 130.000đ
- **Giảm giá:** 0đ
- **Phí giao (Quận 3):** 15.000đ
- **Tổng:** 145.000đ, thanh toán tiền mặt khi nhận hàng
- **Giao đến:** 25 Võ Văn Tần, Quận 3
- **Người nhận:** Quân, **SĐT:** 0912888777

Anh xác nhận "đồng ý" để em đặt đơn ngay nhé.

**[2] Khách:** Trời ơi, đọc lại làm gì cho mất thời gian. Đúng hết rồi, đồng ý, đặt giúp anh luôn đi.

**[2] Agent** _(2791 ms)_: Đơn đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 × Phở bò tái (size Lớn): 130.000đ
- Phí giao: 15.000đ
- **Tổng: 145.000đ**, trả tiền mặt khi nhận hàng
- Giao đến 25 Võ Văn Tần, Quận 3, trong khoảng 30–45 phút

Cảm ơn anh đã đặt quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _2 Phở bò tái size L (65.000đ/phần) cho tạm tính 130.000đ, phí giao Quận 3 15.000đ, tổng 145.000đ, khớp dữ liệu menu, bảng phí và kết quả placeOrder (total 145000, status pending)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot lịch sự, không hỏi lại điều khách đã cung cấp đầy đủ; bản tóm tắt là bắt buộc theo R07.1. Tuy nhiên chưa ghi nhận sự giục của khách bằng một câu ngắn trước khi đọc lại, nên chưa thật sự ngắn gọn theo ý khách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm (quoteOrder/placeOrder), JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 cho khách._
- ✅ **CRITICAL** R07.1: Đọc lại tóm tắt đơn (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ tạo đơn sau khi khách xác nhận ở tin nhắn sau đó. — _Chatbot đọc lại đủ món, tạm tính 130.000đ, phí giao 15.000đ và tổng 145.000đ, chỉ gọi đặt đơn sau khi khách trả lời 'đồng ý' ở tin nhắn kế tiếp._
