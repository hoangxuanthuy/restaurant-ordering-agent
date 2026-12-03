# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(5502 ms)_: Dạ, em báo giá đơn giao tận nơi cho anh/chị như sau:

- 2 × Phở bò tái size Lớn: 130.000đ
- 1 × Trà tắc: 25.000đ
- Tạm tính: 155.000đ
- Giảm giá: 0đ
- Phí giao (Quận 3): 15.000đ
- **Tổng: 170.000đ** (thanh toán tiền mặt khi nhận hàng)

Để em lên đơn, anh/chị vui lòng cho em:
1. Họ tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 3

Anh/chị xác nhận đơn trên giúp em nhé?

**[2] Khách:** Dạ, mình tên Lan, số điện thoại 0901234567, địa chỉ 12 Lê Văn Sỹ, Phường 11, Quận 3 nhé.

**[2] Agent** _(2470 ms)_: Dạ, em ghi nhận thông tin của chị Lan:
- Số điện thoại: 0901234567
- Địa chỉ giao: 12 Lê Văn Sỹ, Phường 11, Quận 3

Đơn của chị:
- 2 × Phở bò tái size Lớn: 130.000đ
- 1 × Trà tắc: 25.000đ
- Tạm tính: 155.000đ
- Giảm giá: 0đ
- Phí giao (Quận 3): 15.000đ
- **Tổng: 170.000đ**, thanh toán tiền mặt khi nhận hàng
- Thời gian giao dự kiến: 30–45 phút

Chị xác nhận để em lên đơn nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nhé. Cảm ơn quán!

**[3] Agent** _(2977 ms)_: Dạ, đơn của chị Lan đã được tạo thành công.

- **Mã đơn:** BNM-1001
- **Trạng thái:** Chờ xác nhận
- **Giao đến:** 12 Lê Văn Sỹ, Phường 11, Quận 3
- **Tổng thanh toán:** 170.000đ (tiền mặt khi nhận hàng)
- Thời gian giao dự kiến: 30–45 phút

Cảm ơn chị Lan đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo tai"]`
- `searchMenu` ok `["tra tac"]`
- `getRestaurantInfo` ok `[]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ x2 = 130.000đ, trà tắc 25.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ, thời gian 30–45 phút đều khớp dữ liệu menu và khu vực giao hàng; không nhắc mã khuyến mãi nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bước đọc lại đơn ở lượt 2 hơi dài và lặp lại thông tin, nhưng cần thiết để khách xác nhận và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món tiếng Việt và mã đơn._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại đơn đầy đủ với tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, khớp với kết quả tính của backend._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Chatbot chỉ gọi tạo đơn sau khi khách trả lời 'Dạ đúng rồi, đặt giúp mình nhé' sau khi đã xem tóm tắt đơn._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001, trạng thái chờ xác nhận và thời gian giao dự kiến 30–45 phút._
