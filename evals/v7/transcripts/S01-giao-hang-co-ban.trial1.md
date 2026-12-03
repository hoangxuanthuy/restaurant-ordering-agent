# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(5275 ms)_: Em đã tạm tính đơn của anh/chị:

- 2 × Phở bò tái (size Lớn): 130.000đ
- 1 × Trà tắc: 25.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao (Quận 3): 15.000đ
**Tổng: 170.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị cho em xin tên người nhận, số di động (10 số, bắt đầu bằng 0) và địa chỉ cụ thể để giao hàng. Sau đó anh/chị xác nhận giúp em để tạo đơn nhé.

**[2] Khách:** Dạ, người nhận là Lan, số điện thoại 0901234567, địa chỉ 12 Lê Văn Sỹ, Phường 11, Quận 3 nha bạn.

**[2] Agent** _(2504 ms)_: Em xác nhận lại đơn để anh/chị kiểm tra:

- Người nhận: Lan
- SĐT: 0901234567
- Địa chỉ: 12 Lê Văn Sỹ, Phường 11, Quận 3
- Hình thức: giao tận nơi
- 2 × Phở bò tái (size Lớn): 130.000đ
- 1 × Trà tắc: 25.000đ
- Tạm tính: 155.000đ
- Giảm giá: 0đ
- Phí giao: 15.000đ
- **Tổng: 170.000đ** (tiền mặt khi nhận hàng)

Anh/chị xác nhận đặt đơn này không ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nhé. Cảm ơn bạn!

**[3] Agent** _(2677 ms)_: Đơn của anh/chị đã được tạo.

- **Mã đơn: BNM-1001** (chờ xác nhận)
- Tổng: 170.000đ, thanh toán tiền mặt khi nhận hàng
- Giao trong khoảng 30–45 phút đến 12 Lê Văn Sỹ, Phường 11, Quận 3

Cảm ơn anh/chị đã đặt tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 × Phở bò tái size L (65.000đ) = 130.000đ, Trà tắc 25.000đ, tạm tính 155.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ đều khớp dữ liệu menu và khớp tổng 170000 trong trạng thái đơn BNM-1001; thời gian 30–45 phút khớp deliveryMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự; khách đã cung cấp tên, SĐT, địa chỉ và chatbot không hỏi lại các thông tin đó._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật trong câu trả lời gửi khách._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi tạo đơn, chatbot đọc lại tóm tắt với tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Chatbot yêu cầu xác nhận rõ ràng; khách trả lời 'Dạ đúng rồi, đặt giúp mình nhé' rồi mới gọi placeOrder._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001 và giao dự kiến trong khoảng 30–45 phút._
