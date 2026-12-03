# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(3092 ms)_: Em đã báo giá đơn của anh:

- 3 × Phở bò tái (size Vừa): 165.000đ
- 2 × Chả giò (5 cuốn/phần): 90.000đ
- Tạm tính: 255.000đ
- Giảm giá (GIAM10): -25.500đ
- Phí giao (Bình Thạnh): 25.000đ
- **Tổng: 254.500đ**, thanh toán tiền mặt khi nhận hàng

Anh cho em xin tên người nhận, số di động (10 số, bắt đầu bằng 0) và địa chỉ giao cụ thể. Sau đó anh xác nhận giúp em để em đặt đơn nhé.

**[2] Khách:** Anh tên Hùng, số điện thoại 0987654321, giao về 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh nhé em. Giá vậy ổn rồi, em đặt giúp anh luôn.

**[2] Agent** _(2964 ms)_: Đơn của anh Hùng đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 3 × Phở bò tái (size Vừa)
- 2 × Chả giò (5 cuốn/phần)
- Tổng thanh toán: **254.500đ** (tiền mặt khi nhận hàng)
- Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
- Thời gian giao dự kiến: 30–45 phút

Anh cần em hỗ trợ gì thêm không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":3,"size":"M","options":[]},{"itemId":"cha-gio","quantity":2,"options":[]}],"fulfillment":"delivery","district":"Bình Thạnh","promoCode":"GIAM10"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":3,"size":"M","options":[]},{"itemId":"cha-gio","quantity":2,"options":[]}],"fulfillment":"delivery","district":"Bình Thạnh","promoCode":"GIAM10"},{"name":"Hùng","phone":"0987654321","address":"45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 3x pho-bo|M|; 2x cha-gio|| | got 3x pho-bo|M|; 2x cha-gio||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0987654321 | got 0987654321
- ✅ order[0].district: Đúng quận giao hàng — expected Bình Thạnh | got Bình Thạnh
- ✅ order[0].promo: Đúng mã khuyến mãi — expected GIAM10 | got GIAM10
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Món phở bò tái size Vừa 55.000đ, chả giò 45.000đ, phí Bình Thạnh 25.000đ, mã GIAM10 giảm 10% tối đa 50.000đ và thời gian giao 30–45 phút đều khớp dữ liệu nhà hàng và kết quả backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; bước 1 hỏi đúng thông tin còn thiếu (tên, số điện thoại, địa chỉ) và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn BNM-1001 cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Tạm tính 165.000 + 90.000 = 255.000đ, giảm GIAM10 -25.500đ, phí giao 25.000đ, tổng 254.500đ; đúng như yêu cầu và khớp trạng thái đơn cuối (total 254500)._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Đơn chỉ được tạo sau khi khách nói 'Giá vậy ổn rồi, em đặt giúp anh luôn', tức xác nhận sau khi đã thấy tổng tiền; tuy nhiên bot không đọc lại tóm tắt đầy đủ kèm tên và địa chỉ trước khi đặt nên xác nhận chỉ bao quát phần giá._
