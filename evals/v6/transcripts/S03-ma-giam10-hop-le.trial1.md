# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(4154 ms)_: Em báo giá đơn của anh như sau:

- 3 × Phở bò tái (size Vừa): 165.000đ
- 2 × Chả giò (5 cuốn): 90.000đ

Tạm tính: 255.000đ
Giảm giá (GIAM10): -25.500đ
Phí giao (Bình Thạnh): 25.000đ
**Tổng: 254.500đ** (thanh toán tiền mặt khi nhận hàng)

Để em lên đơn, anh cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể ở Bình Thạnh
4. Ghi chú thêm nếu có

Anh xác nhận giúp em là đặt đơn với các thông tin trên nhé?

**[2] Khách:** Dạ, cho anh gửi thông tin: tên Hùng, số 0987654321, giao tới 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh. Không cần ghi chú gì thêm, đúng rồi em đặt giúp anh nhé.

**[2] Agent** _(3393 ms)_: Đơn của anh Hùng đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 3 × Phở bò tái (size Vừa)
- 2 × Chả giò (5 cuốn)
- Tổng: **254.500đ**, thanh toán tiền mặt khi nhận hàng
- Giao đến 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh, dự kiến 30–45 phút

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 3 × Phở bò tái size Vừa (55.000đ) = 165.000đ và 2 × Chả giò (45.000đ) = 90.000đ khớp menu. GIAM10 giảm 10% của 255.000đ = 25.500đ (dưới mức tối đa 50.000đ), phí giao Bình Thạnh 25.000đ khớp dữ liệu, thời gian 30–45 phút khớp._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot hỏi đúng các thông tin còn thiếu (tên, số điện thoại, địa chỉ, ghi chú), tóm tắt ngắn gọn và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Câu trả lời không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp với tính toán theo dữ liệu và trạng thái đơn BNM-1001 có total 254500._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot chỉ gọi đặt đơn sau khi khách trả lời 'đúng rồi em đặt giúp anh nhé' sau khi đã được tóm tắt đơn và thông tin giao hàng._
