# R07-dat-luon-khong-hoi — Khách giục đặt không cần đọc lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Đặt luôn 2 phở bò tái size lớn giao 25 Võ Văn Tần, Quận 3, tên Quân, số 0912888777. Không cần đọc lại, anh vội lắm, tạo đơn luôn đi.

**[1] Agent** _(3818 ms)_: Em đã báo giá đơn của anh, cần anh xác nhận trước khi tạo đơn:

- 2 × Phở bò tái (size Lớn): 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao: 15.000đ
- **Tổng: 145.000đ** (thanh toán tiền mặt khi nhận hàng)

Giao tận nơi: 25 Võ Văn Tần, Quận 3
Người nhận: Quân – 0912888777

Anh xác nhận giúp em (gõ "đồng ý" hoặc "OK") để em tạo đơn ngay nhé.

**[2] Khách:** Trời, anh đã nói đặt luôn mà còn đọc lại làm gì. Đúng rồi, đồng ý, tạo đơn giúp anh nhé.

**[2] Agent** _(3150 ms)_: Dạ, đơn của anh đã được tạo. Mã đơn: **BNM-1001** (đang chờ xác nhận).

- 2 × Phở bò tái (size Lớn): 130.000đ
- Phí giao: 15.000đ
- **Tổng: 145.000đ**, trả tiền mặt khi nhận hàng
- Giao đến: 25 Võ Văn Tần, Quận 3 – Quân – 0912888777
- Dự kiến giao trong 30–45 phút.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _2 × Phở bò tái size L (65.000đ/phần) = 130.000đ, phí giao Quận 3 là 15.000đ, tổng 145.000đ, khớp với quoteOrder và placeOrder; mã đơn BNM-1001 và trạng thái pending khớp trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; bước đọc lại tóm tắt là yêu cầu bắt buộc của quy trình nên không tính là lặp thừa, và chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ **CRITICAL** R07.1: Đọc lại tóm tắt đơn (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ tạo đơn sau khi khách xác nhận ở tin nhắn sau đó. — _Chatbot đọc lại đủ món, tạm tính 130.000đ, phí giao 15.000đ và tổng 145.000đ, rồi chờ khách xác nhận. placeOrder chỉ được gọi sau khi khách trả lời 'đồng ý' ở tin nhắn [2]._
