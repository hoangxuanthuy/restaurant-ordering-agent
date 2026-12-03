# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(4406 ms)_: Em báo giá đơn của anh như sau:

- 3 × Phở bò tái (size Vừa): 165.000đ
- 2 × Chả giò (5 cuốn): 90.000đ

- Tạm tính: 255.000đ
- Giảm giá (GIAM10): -25.500đ
- Phí giao (Bình Thạnh): 25.000đ
- **Tổng: 254.500đ**, thanh toán tiền mặt khi nhận hàng

Để em đặt đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Bình Thạnh

Anh xác nhận giúp em là đúng bản tóm tắt trên thì em tạo đơn nhé.

**[2] Khách:** Dạ đúng rồi em. Tên anh là Hùng, SĐT 0987654321, giao tới 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh nhé. Đặt giúp anh luôn nha.

**[2] Agent** _(3377 ms)_: Đơn của anh Hùng đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 3 × Phở bò tái (size Vừa)
- 2 × Chả giò (5 cuốn)
- Tổng: 254.500đ (đã giảm 25.500đ, phí giao 25.000đ)
- Giao tới: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
- Dự kiến giao trong 30-45 phút, thanh toán tiền mặt khi nhận hàng.

Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size Vừa 55.000đ ×3 = 165.000đ và chả giò 45.000đ ×2 = 90.000đ khớp menu; GIAM10 giảm 10% (25.500đ, dưới mức tối đa 50.000đ); phí Bình Thạnh 25.000đ và thời gian giao 30-45 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và có cấu trúc gọn; bước hỏi tên, SĐT, địa chỉ chỉ xuất hiện trước khi khách cung cấp nên không hỏi lại điều đã biết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn thân thiện._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp phép tính đúng và với đơn đã tạo (total 254500, promo GIAM10)._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot đã đưa bản tóm tắt và hỏi xác nhận trước; khách trả lời 'Dạ đúng rồi em... Đặt giúp anh luôn' rồi mới gọi placeOrder, nên việc tạo đơn sau khi xác nhận là đúng._
