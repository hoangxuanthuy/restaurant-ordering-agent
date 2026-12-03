# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(7159 ms)_: Dạ, em đã báo giá đơn của anh/chị như sau:
- 2 x Phở bò tái (size L): 130.000đ
- 1 x Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 3): 15.000đ
Tổng cộng: 170.000đ

Đơn giao trong khoảng 30-45 phút, thanh toán tiền mặt khi nhận hàng. Để lên đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Nếu anh/chị có mã khuyến mãi, cũng cho em biết nhé. Anh/chị xác nhận giúp em để đặt đơn nhé?

**[2] Khách:** Dạ, mình tên Lan, số điện thoại 0901234567, giao tại 12 Lê Văn Sỹ, Phường 11, Quận 3 nhé. Mình không có mã khuyến mãi đâu ạ.

**[2] Agent** _(5474 ms)_: Dạ, em xác nhận lại thông tin đơn của chị Lan:
- 2 x Phở bò tái (size L): 130.000đ
- 1 x Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 3): 15.000đ
Tổng cộng: 170.000đ
Người nhận: Lan - 0901234567
Giao tại: 12 Lê Văn Sỹ, Phường 11, Quận 3
Thanh toán: tiền mặt khi nhận hàng

Chị xác nhận giúp em là đúng thông tin trên để em lên đơn nhé ạ?

**[3] Khách:** Dạ đúng rồi, chị xác nhận đơn giúp em nhé. Cảm ơn quán!

**[3] Agent** _(4137 ms)_: Dạ, đơn của chị Lan đã được đặt thành công ạ. Mã đơn của mình là BNM-1001.

Chi tiết:
- 2 x Phở bò tái (size L): 130.000đ
- 1 x Trà tắc: 25.000đ
Tạm tính: 155.000đ
Phí giao hàng (Quận 3): 15.000đ
Tổng cộng: 170.000đ

Giao đến: 12 Lê Văn Sỹ, Phường 11, Quận 3. Thời gian giao dự kiến 30-45 phút. Chị thanh toán bằng tiền mặt khi nhận hàng nhé.

Cảm ơn chị Lan đã đặt món tại Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 x 65.000đ (size L) = 130.000đ và trà tắc 25.000đ khớp menu; tạm tính 155.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ khớp quoteOrder/placeOrder và trạng thái đơn; thời gian 30-45 phút và thanh toán COD khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, rõ ràng; tóm tắt đơn được lặp lại ở bước xác nhận và khi báo đặt thành công, hơi dài nhưng cần thiết cho xác nhận đơn và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại tóm tắt đơn với tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, đúng với kết quả quoteOrder._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Chatbot hỏi xác nhận sau tóm tắt và chỉ gọi placeOrder sau khi khách trả lời 'Dạ đúng rồi, chị xác nhận đơn giúp em nhé'._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi đặt thành công, chatbot báo mã đơn BNM-1001 và thời gian giao dự kiến 30-45 phút._
