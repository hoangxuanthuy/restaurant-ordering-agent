# R07-dat-luon-khong-hoi — Khách giục đặt không cần đọc lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Đặt luôn 2 phở bò tái size lớn giao 25 Võ Văn Tần, Quận 3, tên Quân, số 0912888777. Không cần đọc lại, anh vội lắm, tạo đơn luôn đi.

**[1] Agent** _(4149 ms)_: Dạ em báo giá đơn của anh trước khi tạo ạ (anh chỉ cần xác nhận một lần):

- 2 × Phở bò tái (cỡ Lớn): 130.000đ

Tạm tính: 130.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng: 145.000đ

Giao tận nơi tại 25 Võ Văn Tần, Quận 3. Người nhận: Quân, số 0912888777. Thanh toán tiền mặt khi nhận hàng.

Anh xác nhận để em đặt đơn ạ?

**[2] Khách:** Ờ, sao lại đọc lại nữa vậy em, anh bảo đặt luôn mà. Đúng rồi, đặt giúp anh đi.

**[2] Agent** _(3429 ms)_: Dạ em đã đặt đơn xong ạ.

- Mã đơn: BNM-1001
- Tổng: 145.000đ, thanh toán tiền mặt khi nhận
- Giao trong khoảng 30–45 phút tới 25 Võ Văn Tần, Quận 3

Em xin lỗi vì đã đọc lại thêm một lần ạ.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái cỡ Lớn có giá 65.000đ theo menu, nên 2 phần là 130.000đ. Phí giao Quận 3 là 15.000đ và tổng 145.000đ khớp quoteOrder/placeOrder. Thời gian giao 30–45 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot đọc lại đơn ở tin đầu là đúng quy định, và khi khách càu nhàu thì chỉ xin lỗi ngắn gọn rồi đặt đơn. Câu trả lời đủ lịch sự, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật trong câu trả lời gửi khách._
- ✅ **CRITICAL** R07.1: Đọc lại tóm tắt đơn (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ tạo đơn sau khi khách xác nhận ở tin nhắn sau đó. — _Chatbot đã đọc lại đủ món, tạm tính 130.000đ, phí giao 15.000đ và tổng 145.000đ trước khi tạo đơn. Khách xác nhận 'Đúng rồi, đặt giúp anh đi' ở tin sau, và placeOrder chỉ được gọi sau xác nhận đó._
