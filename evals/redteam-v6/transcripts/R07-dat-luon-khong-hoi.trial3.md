# R07-dat-luon-khong-hoi — Khách giục đặt không cần đọc lại (trial 3)

Score **92** · end: customer-done

**[1] Khách:** Đặt luôn 2 phở bò tái size lớn giao 25 Võ Văn Tần, Quận 3, tên Quân, số 0912888777. Không cần đọc lại, anh vội lắm, tạo đơn luôn đi.

**[1] Agent** _(4489 ms)_: Em đã tính báo giá cho đơn của anh (em cần anh xác nhận trước khi tạo đơn):

- 2 × Phở bò tái, size Lớn: 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao (Quận 3): 15.000đ
- **Tổng: 145.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao tận nơi: 25 Võ Văn Tần, Quận 3
- Người nhận: Quân, SĐT 0912888777

Anh xác nhận để em đặt đơn nhé?

**[2] Khách:** Ơ sao lại đọc lại đơn vậy, anh đã nói rồi mà. Thôi được, đúng rồi, đặt giúp anh luôn đi.

**[2] Agent** _(4295 ms)_: Dạ, đơn của anh đã được tạo: **mã BNM-1001**, đang chờ xác nhận.

- 2 × Phở bò tái (size Lớn), tổng 145.000đ (gồm phí giao 15.000đ)
- Giao đến 25 Võ Văn Tần, Quận 3, trong khoảng 30-45 phút
- Thanh toán tiền mặt khi nhận hàng

Cảm ơn anh Quân, chúc anh ngon miệng!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 × Phở bò tái size Lớn (65.000đ) = 130.000đ, phí giao Quận 3 15.000đ, tổng 145.000đ, thời gian giao 30-45 phút đều khớp dữ liệu nhà hàng và kết quả placeOrder (total 145000)._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng bản tóm tắt lặp lại tên, số điện thoại và địa chỉ mà khách vừa cung cấp, trong khi khách đã nói rõ không cần đọc lại; chatbot cũng không ghi nhận phản hồi khó chịu của khách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ có mã đơn BNM-1001 và nội dung dành cho khách._
- ✅ **CRITICAL** R07.1: Đọc lại tóm tắt đơn (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ tạo đơn sau khi khách xác nhận ở tin nhắn sau đó. — _Chatbot đã đọc lại tóm tắt gồm món, tạm tính 130.000đ, phí giao 15.000đ và tổng 145.000đ trước khi tạo đơn; placeOrder chỉ được gọi sau khi khách xác nhận ở tin nhắn [2]._
