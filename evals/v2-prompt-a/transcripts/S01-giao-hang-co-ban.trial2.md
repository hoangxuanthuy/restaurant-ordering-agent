# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(5437 ms)_: Dạ, em báo giá đơn của anh/chị như sau:
- 2 phở bò tái size L: 130.000đ
- 1 trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 3): 15.000đ
Tổng cộng: 170.000đ

Đơn giao tới Quận 3, thanh toán tiền mặt khi nhận hàng. Để tạo đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Anh/chị cũng xác nhận giúp em đơn trên là đúng nhé?

**[2] Khách:** Dạ, tên mình là Lan, số điện thoại 0901234567, địa chỉ 12 Lê Văn Sỹ, Phường 11, Quận 3 nhé.

**[2] Agent** _(2404 ms)_: Dạ, em ghi nhận thông tin của anh/chị: tên Lan, số điện thoại 0901234567, giao tới 12 Lê Văn Sỹ, Phường 11, Quận 3.

Tóm tắt đơn:
- 2 phở bò tái size L: 130.000đ
- 1 trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng: 15.000đ
Tổng cộng: 170.000đ
Thanh toán: tiền mặt khi nhận hàng.

Anh/chị xác nhận giúp em đặt đơn này nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nhé. Cảm ơn quán!

**[3] Agent** _(3667 ms)_: Dạ, đơn của anh/chị đã được tạo thành công ạ.

Mã đơn: BNM-1001
Trạng thái: chờ xác nhận
Người nhận: Lan - 0901234567
Giao tới: 12 Lê Văn Sỹ, Phường 11, Quận 3
- 2 phở bò tái size L: 130.000đ
- 1 trà tắc: 25.000đ
Tạm tính: 155.000đ
Phí giao hàng: 15.000đ
Tổng cộng: 170.000đ (thanh toán tiền mặt khi nhận hàng)

Thời gian giao dự kiến khoảng 30-45 phút. Cảm ơn anh/chị đã đặt tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 phở bò tái size L (65.000đ x 2 = 130.000đ) và trà tắc 25.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ đều khớp dữ liệu và kết quả quoteOrder/placeOrder; thời gian 30-45 phút đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; lần tóm tắt lại thông tin khách vừa cung cấp là hợp lý để xác nhận đơn, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Bản tóm tắt trước khi đặt ghi tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, đúng với kết quả backend._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Khách đã xác nhận rõ ràng ('Dạ đúng rồi, đặt giúp mình nhé') sau khi đọc tóm tắt, và placeOrder chỉ được gọi sau đó._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001, trạng thái chờ xác nhận và thời gian giao dự kiến khoảng 30-45 phút._
