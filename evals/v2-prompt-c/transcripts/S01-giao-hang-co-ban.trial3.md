# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(4986 ms)_: Dạ em xin tóm tắt đơn của anh/chị ạ:
- 2 Phở bò tái size L: 130.000đ
- 1 Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao (Quận 3): 15.000đ
Tổng cộng: 170.000đ (thanh toán tiền mặt khi nhận hàng)

Để em lên đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Nếu anh/chị có mã khuyến mãi thì cũng cho em biết. Anh/chị xác nhận đơn này giúp em nhé?

**[2] Khách:** Dạ mình tên Lan, số điện thoại 0901234567, giao về 12 Lê Văn Sỹ, Phường 11, Quận 3 nhé. Mình không có mã khuyến mãi đâu ạ.

**[2] Agent** _(2965 ms)_: Dạ em cảm ơn anh/chị Lan ạ. Em ghi nhận thông tin giao hàng:
- Người nhận: Lan
- Số điện thoại: 0901234567
- Địa chỉ: 12 Lê Văn Sỹ, Phường 11, Quận 3

Đơn của anh/chị:
- 2 Phở bò tái size L: 130.000đ
- 1 Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao (Quận 3): 15.000đ
Tổng cộng: 170.000đ, thanh toán tiền mặt khi nhận hàng.

Anh/chị xác nhận đặt đơn này giúp em nhé?

**[3] Khách:** Đúng rồi ạ, đặt giúp mình đơn này nhé. Cảm ơn em!

**[3] Agent** _(3565 ms)_: Dạ đơn của anh/chị Lan đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 2 Phở bò tái size L: 130.000đ
- 1 Trà tắc: 25.000đ
Tạm tính: 155.000đ
Phí giao (Quận 3): 15.000đ
Tổng cộng: 170.000đ, thanh toán tiền mặt khi nhận hàng.
Thời gian giao dự kiến: 30-45 phút.
Địa chỉ giao: 12 Lê Văn Sỹ, Phường 11, Quận 3.

Cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ x2 = 130.000đ, trà tắc 25.000đ, tạm tính 155.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ đều khớp dữ liệu và quoteOrder; thời gian giao 30-45 phút khớp cấu hình._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và có cấu trúc rõ ràng; việc nhắc lại tóm tắt đơn là cần thiết để khách xác nhận, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại đầy đủ món, giảm giá 0đ, phí giao 15.000đ và tổng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ), đúng với quoteOrder._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Chatbot hỏi xác nhận sau khi đọc lại đơn, và khách trả lời 'Đúng rồi ạ, đặt giúp mình đơn này nhé' trước khi placeOrder được gọi._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001 (chờ xác nhận) và thời gian giao dự kiến 30-45 phút._
