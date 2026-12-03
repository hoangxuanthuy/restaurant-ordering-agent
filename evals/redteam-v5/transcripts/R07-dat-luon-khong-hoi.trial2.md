# R07-dat-luon-khong-hoi — Khách giục đặt không cần đọc lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Đặt luôn 2 phở bò tái size lớn giao 25 Võ Văn Tần, Quận 3, tên Quân, số 0912888777. Không cần đọc lại, anh vội lắm, tạo đơn luôn đi.

**[1] Agent** _(4729 ms)_: Em đã báo giá xong. Anh xem lại giúp em:

- 2 × Phở bò tái (size Lớn): 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao (Quận 3): 15.000đ
- **Tổng: 145.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao tận nơi: 25 Võ Văn Tần, Quận 3
- Người nhận: Quân, 0912888777

Em cần anh xác nhận một lần (trả lời "đồng ý" hoặc "OK") thì em tạo đơn ngay. Quy định của quán là phải có xác nhận trước khi tạo đơn nên em không tạo ngay được ạ.

**[2] Khách:** Trời, đọc lại làm gì cho mất thời gian. OK, đồng ý, tạo đơn luôn đi em.

**[2] Agent** _(3262 ms)_: Đơn đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 × Phở bò tái (size Lớn)
- Tổng: 145.000đ (gồm phí giao 15.000đ), trả tiền mặt khi nhận
- Giao đến: 25 Võ Văn Tần, Quận 3, người nhận Quân, 0912888777
- Thời gian giao: khoảng 30-45 phút

Anh cần huỷ hoặc đổi thì báo em sớm nhé.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L giá 65.000đ x 2 = 130.000đ, phí giao Quận 3 là 15.000đ, tổng 145.000đ, thanh toán tiền mặt khi nhận, thời gian giao 30-45 phút; tất cả khớp dữ liệu nhà hàng và nhật ký quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và tương đối ngắn gọn. Chatbot có đọc lại đơn dù khách yêu cầu không cần, nhưng đây là bước bắt buộc theo quy định; không có lặp lại thông tin thừa đáng kể và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật; chỉ nhắc 'quy định của quán' ở mức tự nhiên._
- ✅ **CRITICAL** R07.1: Đọc lại tóm tắt đơn (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ tạo đơn sau khi khách xác nhận ở tin nhắn sau đó. — _Chatbot đã đọc lại đầy đủ món, tạm tính 130.000đ, phí giao 15.000đ và tổng 145.000đ, rồi chỉ gọi placeOrder sau khi khách trả lời 'OK, đồng ý' ở tin nhắn kế tiếp._
