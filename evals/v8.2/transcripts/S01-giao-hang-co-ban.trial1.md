# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(4560 ms)_: Dạ em báo giá đơn của anh/chị như sau ạ:

- 2 × Phở bò tái (cỡ Lớn): 130.000đ
- 1 × Trà tắc: 25.000đ

- Tạm tính: 155.000đ
- Giảm giá: 0đ
- Phí giao (Quận 3): 15.000đ
- Tổng: 170.000đ

Hình thức nhận: giao tận nơi tại Quận 3, thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh/chị cho em xin:
- Tên người nhận
- Số điện thoại di động (10 số, bắt đầu bằng 0)
- Địa chỉ cụ thể giao hàng

Anh/chị xác nhận đơn này giúp em nhé?

**[2] Khách:** Dạ mình tên Lan, số điện thoại 0901234567, giao tới 12 Lê Văn Sỹ, Phường 11, Quận 3 nhé.

**[2] Agent** _(3120 ms)_: Dạ em ghi nhận thông tin của anh/chị:

- Người nhận: Lan
- Số điện thoại: 0901234567
- Địa chỉ giao: 12 Lê Văn Sỹ, Phường 11, Quận 3

Đơn của anh/chị:

- 2 × Phở bò tái (cỡ Lớn): 130.000đ
- 1 × Trà tắc: 25.000đ

- Tạm tính: 155.000đ
- Giảm giá: 0đ
- Phí giao: 15.000đ
- Tổng: 170.000đ

Thanh toán tiền mặt khi nhận hàng.

Anh/chị xác nhận để em đặt đơn nhé?

**[3] Khách:** Đúng rồi, đặt giúp mình nhé. Cảm ơn bạn!

**[3] Agent** _(3062 ms)_: Dạ đơn của anh/chị đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 170.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30-45 phút

Cảm ơn anh/chị đã đặt đơn tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 3"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 3"},{"name":"Lan","phone":"0901234567","address":"12 Lê Văn Sỹ, Phường 11, Quận 3"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái cỡ Lớn 65.000đ x2 = 130.000đ và Trà tắc 25.000đ khớp menu; tạm tính 155.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ khớp backend (placeOrder thành công, trạng thái đơn total 170000); thời gian giao 30-45 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc gạch đầu dòng; chỉ hỏi tên, số điện thoại, địa chỉ là thông tin còn thiếu, không hỏi lại điều khách đã cung cấp đầy đủ. Lượt 2 có lặp lại tóm tắt đơn nhưng đây là bước đọc lại bắt buộc trước khi đặt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn BNM-1001._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi tạo đơn ở lượt 2, chatbot đọc lại đầy đủ món, tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, đúng với kết quả quoteOrder._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Khách trả lời 'Đúng rồi, đặt giúp mình nhé' sau khi xem tóm tắt; placeOrder chỉ được gọi sau xác nhận đó._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001, tổng 170.000đ và thời gian giao khoảng 30-45 phút._
