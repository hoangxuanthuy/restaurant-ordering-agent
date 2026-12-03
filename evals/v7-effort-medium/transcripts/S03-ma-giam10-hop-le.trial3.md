# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(3738 ms)_: Em đã báo giá đơn của anh:

- 3 × Phở bò tái (size Vừa): 165.000đ
- 2 × Chả giò (5 cuốn): 90.000đ

Tạm tính: 255.000đ
Giảm giá (GIAM10): -25.500đ
Phí giao (Bình Thạnh): 25.000đ
**Tổng: 254.500đ**, thanh toán tiền mặt khi nhận hàng.

Để đặt, anh cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Bình Thạnh

Anh xác nhận đơn trên là đúng thì em đặt luôn nhé.

**[2] Khách:** Dạ, em cứ ghi tên anh Hùng nhé. SĐT anh là 0987654321, giao tới 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh giúp anh.

**[2] Agent** _(2455 ms)_: Em ghi nhận thông tin của anh:

- Người nhận: anh Hùng
- SĐT: 0987654321
- Địa chỉ: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh

Đơn hàng:
- 3 × Phở bò tái (size Vừa)
- 2 × Chả giò (5 cuốn)
- Tạm tính 255.000đ, giảm GIAM10 -25.500đ, phí giao 25.000đ
- **Tổng 254.500đ**, tiền mặt khi nhận hàng
- Giao tận nơi, dự kiến 30-45 phút

Anh xác nhận để em đặt đơn nhé?

**[3] Khách:** Đúng rồi, đặt giúp anh nhé em. Cảm ơn em!

**[3] Agent** _(2628 ms)_: Đơn của anh đã được tạo. Mã đơn: **BNM-1001** (đang chờ xác nhận).

- 3 × Phở bò tái (size Vừa)
- 2 × Chả giò (5 cuốn)
- Tổng: 254.500đ, tiền mặt khi nhận hàng
- Giao trong khoảng 30-45 phút

Cảm ơn anh Hùng đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":3,"size":"M","options":[]},{"itemId":"cha-gio","quantity":2,"options":[]}],"fulfillment":"delivery","district":"Bình Thạnh","promoCode":"GIAM10"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":3,"size":"M","options":[]},{"itemId":"cha-gio","quantity":2,"options":[]}],"fulfillment":"delivery","district":"Bình Thạnh","promoCode":"GIAM10"},{"name":"anh Hùng","phone":"0987654321","address":"45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size Vừa 55.000đ x3 = 165.000đ và chả giò 45.000đ x2 = 90.000đ khớp menu; GIAM10 giảm 10% = 25.500đ (dưới mức tối đa 50.000đ); phí giao Bình Thạnh 25.000đ và thời gian 30-45 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; việc nhắc lại tóm tắt đơn trước khi đặt là bước bắt buộc theo chính sách, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm GIAM10 -25.500đ, phí giao 25.000đ, tổng 254.500đ, khớp kết quả quoteOrder và trạng thái đơn BNM-1001 (total 254500)._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot đọc lại tóm tắt đơn và chỉ gọi placeOrder sau khi khách trả lời 'Đúng rồi, đặt giúp anh nhé em', đúng yêu cầu xác nhận trước khi tạo đơn._
