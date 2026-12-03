# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(6507 ms)_: Dạ em báo giá đơn của anh/chị như sau ạ:
- 3 Phở bò tái size M (Vừa): 165.000đ
- 2 Chả giò (5 cuốn): 90.000đ
Tạm tính: 255.000đ
Giảm giá (GIAM10): -25.500đ
Phí giao hàng (Bình Thạnh): 25.000đ
Tổng cộng: 254.500đ, thanh toán tiền mặt khi nhận hàng.

Anh/chị vui lòng cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể. Sau đó anh/chị xác nhận giúp em để em lên đơn ạ.

**[2] Khách:** Dạ tên mình là Hùng, số điện thoại 0987654321, giao về 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh nhé em.

**[2] Agent** _(3013 ms)_: Dạ em xác nhận lại thông tin đơn của anh Hùng ạ:
- 3 Phở bò tái size M (Vừa): 165.000đ
- 2 Chả giò (5 cuốn): 90.000đ
Tạm tính: 255.000đ
Giảm giá (GIAM10): -25.500đ
Phí giao hàng (Bình Thạnh): 25.000đ
Tổng cộng: 254.500đ, thanh toán tiền mặt khi nhận hàng.
Người nhận: Hùng, SĐT: 0987654321
Địa chỉ giao: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh.

Anh xác nhận giúp em là đơn này đúng và đặt luôn nhé ạ?

**[3] Khách:** Đúng rồi, đặt giúp mình nhé em, cảm ơn em!

**[3] Agent** _(4260 ms)_: Dạ đơn của anh Hùng đã được tạo thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 3 Phở bò tái size M (Vừa)
- 2 Chả giò (5 cuốn)
Tổng cộng: 254.500đ, thanh toán tiền mặt khi nhận hàng.
Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh, dự kiến 30-45 phút.

Cảm ơn anh Hùng đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng ("Dạ em báo giá đơn của anh/chị như sau ạ")._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 3 phở bò tái size M 55.000đ x3 = 165.000đ và 2 chả giò 45.000đ x2 = 90.000đ khớp menu; GIAM10 giảm 10% của 255.000đ = 25.500đ (dưới mức tối đa 50.000đ); phí giao Bình Thạnh 25.000đ khớp dữ liệu; tổng 254.500đ khớp kết quả placeOrder/trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; ở bước xác nhận chatbot chỉ nhắc lại đơn để khách kiểm tra trước khi đặt, và chỉ hỏi những thông tin khách chưa cung cấp (tên, SĐT, địa chỉ)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và trạng thái 'chờ xác nhận' dành cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm giá -25.500đ, phí giao 25.000đ và tổng cộng 254.500đ, khớp với quoteOrder và placeOrder._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot hỏi xác nhận rõ ràng ("Anh xác nhận giúp em là đơn này đúng và đặt luôn nhé ạ?") và chỉ gọi placeOrder sau khi khách trả lời "Đúng rồi, đặt giúp mình nhé em"._
