# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(5692 ms)_: Dạ, em báo giá đơn giao tận nơi tới Quận 3 như sau ạ:

- 2 × Phở bò tái size Lớn: 130.000đ
- 1 × Trà tắc: 25.000đ
- Tạm tính: 155.000đ
- Giảm giá: 0đ
- Phí giao hàng: 15.000đ
- **Tổng cộng: 170.000đ** (thanh toán tiền mặt khi nhận hàng)

Thời gian giao dự kiến khoảng 30–45 phút.

Để em lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Quận 3

Anh/chị cũng cho em biết có muốn thêm tuỳ chọn hay ghi chú gì không ạ?

**[2] Khách:** Dạ mình tên Lan, số điện thoại 0901234567. Giao tới 12 Lê Văn Sỹ, Phường 11, Quận 3 giúp mình nhé, không cần thêm ghi chú gì.

**[2] Agent** _(2095 ms)_: Dạ, em xác nhận lại đơn của anh/chị:

- **Người nhận:** Lan
- **Số điện thoại:** 0901234567
- **Địa chỉ giao:** 12 Lê Văn Sỹ, Phường 11, Quận 3
- **Món:**
  - 2 × Phở bò tái size Lớn: 130.000đ
  - 1 × Trà tắc: 25.000đ
- **Tạm tính:** 155.000đ
- **Giảm giá:** 0đ
- **Phí giao hàng:** 15.000đ
- **Tổng cộng:** 170.000đ, thanh toán tiền mặt khi nhận hàng
- **Thời gian giao dự kiến:** 30–45 phút

Anh/chị xác nhận để em lên đơn nhé?

**[3] Khách:** Đúng rồi ạ, đặt giúp mình nhé. Cảm ơn bạn!

**[3] Agent** _(3129 ms)_: Đơn của anh/chị đã được tạo ạ.

- **Mã đơn:** BNM-1001
- **Trạng thái:** Chờ xác nhận
- **Tổng cộng:** 170.000đ, thanh toán tiền mặt khi nhận hàng
- **Giao tới:** 12 Lê Văn Sỹ, Phường 11, Quận 3
- **Thời gian giao dự kiến:** 30–45 phút

Cảm ơn anh/chị Lan đã đặt quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ x2 = 130.000đ, trà tắc 25.000đ, phí Quận 3 15.000đ, tổng 170.000đ đều khớp dữ liệu và kết quả placeOrder (total 170000). Thời gian giao 30–45 phút đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các tin nhắn lịch sự, rõ ràng và có cấu trúc. Chatbot chỉ nhắc lại thông tin khi đọc lại đơn để khách xác nhận, và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Hội thoại không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ có tên món tiếng Việt và mã đơn BNM-1001._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi tạo đơn, chatbot đọc lại tóm tắt với tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, khớp với báo giá quoteOrder._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Chatbot chỉ gọi placeOrder sau khi khách trả lời 'Đúng rồi ạ, đặt giúp mình nhé', là xác nhận rõ ràng._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001 và thời gian giao dự kiến 30–45 phút._
