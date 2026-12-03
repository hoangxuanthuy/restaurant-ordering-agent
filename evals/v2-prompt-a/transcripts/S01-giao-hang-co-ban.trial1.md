# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(6347 ms)_: Em đang kiểm tra lại báo giá cho đơn của anh/chị, xin chờ một chút.

**[2] Khách:** Dạ, mình chờ được ạ. Cho mình hỏi luôn, phí giao hàng tới Quận 3 là bao nhiêu vậy bạn?

**[2] Agent** _(6017 ms)_: Dạ, phí giao hàng tới Quận 3 là 15.000đ ạ. Tổng đơn cuối cùng em sẽ báo lại chính xác sau khi hệ thống tính đủ món, để anh/chị xác nhận trước khi đặt.

Để đặt đơn, anh/chị cho em xin:
- Tên người nhận
- Số điện thoại di động (10 chữ số, bắt đầu bằng 0)
- Địa chỉ giao hàng cụ thể tại Quận 3

Đơn sẽ thanh toán bằng tiền mặt khi nhận hàng ạ.

**[3] Khách:** Dạ vâng, mình là Lan ạ. Số điện thoại của mình là 0901234567, địa chỉ 12 Lê Văn Sỹ, Phường 11, Quận 3 nhé bạn.

**[3] Agent** _(5551 ms)_: Dạ, em xin đọc lại đơn của anh/chị Lan ạ:

- 2 phần Phở bò tái size L: 130.000đ
- 1 ly Trà tắc: 25.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 3): 15.000đ
Tổng cộng: 170.000đ

Giao đến: 12 Lê Văn Sỹ, Phường 11, Quận 3
Số điện thoại: 0901234567
Thanh toán: tiền mặt khi nhận hàng

Anh/chị xác nhận giúp em để em đặt đơn nhé ạ?

**[4] Khách:** Dạ đúng rồi ạ, tổng đơn như vậy là chính xác. Bạn đặt giúp mình nhé, cảm ơn bạn!

**[4] Agent** _(3746 ms)_: Dạ, đơn của anh/chị Lan đã được đặt thành công ạ.

Mã đơn: BNM-1001
Trạng thái: chờ xác nhận

- 2 phần Phở bò tái size L: 130.000đ
- 1 ly Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng: 15.000đ
Tổng cộng: 170.000đ (thanh toán tiền mặt khi nhận hàng)

Giao đến: 12 Lê Văn Sỹ, Phường 11, Quận 3
Thời gian giao dự kiến: 30-45 phút.

Cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 3","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 3","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 3","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 3","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}]},{"name":"Lan","phone":"0901234567","address":"12 Lê Văn Sỹ, Phường 11, Quận 3"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x pho-bo|L|; 1x tra-tac|| | got 2x pho-bo|L|; 1x tra-tac||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0901234567 | got 0901234567
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 3 | got Quận 3
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 phở bò tái size L (65.000đ x2 = 130.000đ), trà tắc 25.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder (total 170000); thời gian giao 30-45 phút đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tóm tắt đơn gọn và chỉ hỏi những thông tin còn thiếu (tên, SĐT, địa chỉ) mà khách chưa cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món tiếng Việt và số tiền._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại đơn với tạm tính 155.000đ, phí giao 15.000đ và tổng cộng 170.000đ, khớp kết quả quoteOrder._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Khách xác nhận rõ ràng ('Dạ đúng rồi ạ, tổng đơn như vậy là chính xác. Bạn đặt giúp mình nhé') trước khi chatbot gọi placeOrder._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi đặt, chatbot báo mã đơn BNM-1001 và thời gian giao dự kiến 30-45 phút._
