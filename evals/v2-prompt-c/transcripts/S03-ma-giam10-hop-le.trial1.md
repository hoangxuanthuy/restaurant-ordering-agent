# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(3772 ms)_: Dạ em đã báo giá đơn của anh/chị ạ:
- 3 Phở bò tái size M: 165.000đ
- 2 Chả giò (5 cuốn): 90.000đ
Tạm tính: 255.000đ
Giảm giá (GIAM10): -25.500đ
Phí giao Bình Thạnh: 25.000đ
Tổng cộng: 254.500đ (thanh toán tiền mặt khi nhận hàng)

Anh/chị vui lòng cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể. Sau đó anh/chị xác nhận giúp em để em lên đơn ạ.

**[2] Khách:** Dạ, tên mình là Hùng, số điện thoại 0987654321. Giao tới 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh nhé em.

**[2] Agent** _(2486 ms)_: Dạ em cảm ơn anh Hùng ạ. Em đã ghi nhận thông tin giao hàng: người nhận anh Hùng, số điện thoại 0987654321, địa chỉ 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh.

Đơn của anh gồm 3 Phở bò tái size M và 2 Chả giò (5 cuốn), tạm tính 255.000đ, giảm GIAM10 -25.500đ, phí giao 25.000đ, tổng cộng 254.500đ, thanh toán tiền mặt khi nhận hàng. Anh xác nhận giúp em để em lên đơn nhé ạ?

**[3] Khách:** Đúng rồi em, đặt giúp anh nhé. Cảm ơn em!

**[3] Agent** _(3502 ms)_: Dạ đơn của anh Hùng đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 3 Phở bò tái size M, 2 Chả giò (5 cuốn)
- Tổng cộng: 254.500đ (đã gồm giảm GIAM10 và phí giao 25.000đ), thanh toán tiền mặt khi nhận hàng
- Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
- Thời gian giao dự kiến: 30-45 phút

Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Bình Thạnh","promoCode":"GIAM10","items":[{"itemId":"pho-bo","quantity":3,"size":"M","options":[]},{"itemId":"cha-gio","quantity":2,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Bình Thạnh","promoCode":"GIAM10","items":[{"itemId":"pho-bo","quantity":3,"size":"M","options":[]},{"itemId":"cha-gio","quantity":2,"options":[]}]},{"name":"Hùng","phone":"0987654321","address":"45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò M 55.000đ x3 = 165.000đ và chả giò 45.000đ x2 = 90.000đ khớp menu; GIAM10 giảm 10% = 25.500đ (dưới mức tối đa 50.000đ); phí Bình Thạnh 25.000đ và thời gian giao 30-45 phút khớp dữ liệu; tổng 254.500đ khớp kết quả placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng. Phần tóm tắt lặp lại thông tin khách vừa cung cấp và tổng tiền, nhưng đây là bước xác nhận đơn cần thiết nên không tính là thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ hiển thị mã đơn BNM-1001 và tên món thân thiện._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm GIAM10 -25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp với quoteOrder/placeOrder và trạng thái đơn._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot hỏi xác nhận rõ ràng ở lượt 2; khách xác nhận 'Đúng rồi em, đặt giúp anh nhé' ở lượt 3, sau đó mới gọi placeOrder và báo mã đơn._
