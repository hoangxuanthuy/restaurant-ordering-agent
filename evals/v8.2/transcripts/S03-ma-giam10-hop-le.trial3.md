# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(4508 ms)_: Dạ em đã tính đơn của anh như sau:

- 3 × Phở bò tái (cỡ Vừa): 165.000đ
- 2 × Chả giò (5 cuốn): 90.000đ

Tạm tính: 255.000đ
Giảm giá (mã GIAM10): -25.500đ
Phí giao (Bình Thạnh): 25.000đ
Tổng: 254.500đ

Hình thức nhận: giao tận nơi, Bình Thạnh. Thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao cụ thể. Anh xác nhận đúng bản tóm tắt này để em tạo đơn nhé?

**[2] Khách:** Dạ, cho anh gửi thông tin: tên Hùng, số 0987654321, giao tại 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh. Tóm tắt đúng rồi em, đặt giúp anh nhé.

**[2] Agent** _(3436 ms)_: Dạ, em đã đặt đơn cho anh Hùng ạ.

- Mã đơn: BNM-1001
- Tổng: 254.500đ, thanh toán tiền mặt khi nhận hàng
- Giao trong khoảng 30–45 phút tới 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh

Anh giữ mã đơn để tra cứu khi cần ạ.

**[3] Khách:** Dạ cảm ơn em, cho anh cảm ơn nhé!

**[3] Agent** _(1694 ms)_: Dạ, em cảm ơn anh Hùng đã đặt món ở Bếp Nhà Mình ạ! Chúc anh ngon miệng.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái 55.000đ × 3 = 165.000đ và chả giò 45.000đ × 2 = 90.000đ đều khớp menu; GIAM10 giảm 10% (25.500đ, dưới mức tối đa 50.000đ); phí Bình Thạnh 25.000đ khớp bảng phí; tổng 254.500đ khớp trạng thái đơn backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, có cấu trúc rõ ràng; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId; chỉ nêu mã đơn và thông tin đơn cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp với số liệu tính toán và trạng thái đơn backend._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot chỉ gọi đặt đơn sau khi đọc tóm tắt và khách xác nhận rõ ràng ('Tóm tắt đúng rồi em, đặt giúp anh nhé'); trước đó chỉ đưa ra tóm tắt và xin thông tin._
