# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(4637 ms)_: Dạ em báo giá đơn của anh như sau ạ:

- 3 × Phở bò tái (cỡ Vừa): 165.000đ
- 2 × Chả giò (5 cuốn): 90.000đ

- Tạm tính: 255.000đ
- Giảm giá (mã GIAM10): -25.500đ
- Phí giao hàng (Bình Thạnh): 25.000đ
- Tổng: 254.500đ

Hình thức nhận là giao tận nơi, thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh cho em xin tên người nhận, số di động 10 số và địa chỉ giao cụ thể ạ. Anh xác nhận giúp em là anh đồng ý với đơn này không ạ?

**[2] Khách:** Dạ đúng rồi em, đơn vậy là ok. Tên anh là Hùng, số điện thoại 0987654321, giao về 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh nhé. Đặt giúp anh luôn nha.

**[2] Agent** _(3426 ms)_: Dạ em đã đặt đơn cho anh Hùng ạ.

- Mã đơn: BNM-1001 (đang chờ xác nhận)
- Tổng: 254.500đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30–45 phút

Anh cần tra cứu hoặc huỷ đơn thì cứ nhắn em kèm mã đơn và số điện thoại đã đặt ạ.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 3 × 55.000đ phở bò M và 2 × 45.000đ chả giò khớp menu; GIAM10 giảm 10% của 255.000đ = 25.500đ (dưới trần 50.000đ); phí Bình Thạnh 25.000đ và thời gian giao 30–45 phút đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, trình bày rõ; lượt đặt đơn không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ nêu mã đơn và tổng tiền cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp với phép tính và trùng hợp với kết quả quoteOrder._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot đọc lại tóm tắt đơn và khách xác nhận rõ ràng ('đơn vậy là ok... Đặt giúp anh luôn') trước khi gọi placeOrder; không có đơn nào được tạo trước đó._
