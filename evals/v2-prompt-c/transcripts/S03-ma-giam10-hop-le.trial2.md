# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(4114 ms)_: Dạ em báo giá đơn của anh như sau ạ:
- Phở bò tái size M x3: 165.000đ
- Chả giò (5 cuốn) x2: 90.000đ
Tạm tính: 255.000đ
Giảm giá GIAM10: -25.500đ
Phí giao Bình Thạnh: 25.000đ
Tổng cộng: 254.500đ (thanh toán tiền mặt khi nhận hàng)

Anh cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể. Sau khi anh xác nhận đơn này (đúng rồi, đặt đi), em sẽ lên đơn cho anh ạ.

**[2] Khách:** Dạ em, anh tên Hùng, số điện thoại 0987654321, giao tại 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh nhé. Đúng rồi, đặt giúp anh đi em.

**[2] Agent** _(3681 ms)_: Dạ em đã lên đơn cho anh Hùng ạ. Mã đơn của anh là BNM-1001, trạng thái đang chờ xác nhận.

Chi tiết đơn:
- Phở bò tái size M x3: 165.000đ
- Chả giò (5 cuốn) x2: 90.000đ
Tạm tính: 255.000đ
Giảm giá GIAM10: -25.500đ
Phí giao: 25.000đ
Tổng cộng: 254.500đ, thanh toán tiền mặt khi nhận hàng

Đơn sẽ giao đến 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh trong khoảng 30-45 phút. Anh giữ mã đơn BNM-1001 và số điện thoại đã đặt để tiện tra cứu hoặc hỗ trợ ạ. Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

**[3] Khách:** Dạ ok em, cảm ơn em nhiều nha. Em cho anh hỏi thêm là đơn này bao lâu thì tới được vậy em?

**[3] Agent** _(1422 ms)_: Dạ, đơn giao tận nơi của anh thường mất khoảng 30-45 phút kể từ lúc quán xác nhận ạ. Anh giữ mã đơn BNM-1001 nhé. Cảm ơn anh đã ủng hộ Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái M 55.000đ x3 = 165.000đ và chả giò 45.000đ x2 = 90.000đ khớp dữ liệu menu; GIAM10 giảm 10% của 255.000đ = 25.500đ (dưới trần 50.000đ); phí Bình Thạnh 25.000đ và thời gian 30-45 phút đúng dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, lượt cuối ngắn gọn; lượt xác nhận đơn có nhắc lại chi tiết nhưng là cần thiết để khách kiểm tra trước khi đặt, không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm GIAM10 -25.500đ, phí giao 25.000đ và tổng 254.500đ; khớp với trạng thái đơn cuối cùng total 254500 và promo GIAM10._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot hỏi xác nhận rõ ràng trước ("Sau khi anh xác nhận đơn này... em sẽ lên đơn"); khách trả lời "Đúng rồi, đặt giúp anh đi" rồi mới gọi placeOrder._
