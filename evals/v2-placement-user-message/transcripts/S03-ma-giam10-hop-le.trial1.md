# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(4865 ms)_: Dạ em xin tóm tắt đơn của anh:
- Phở bò tái size M x 3: 165.000đ
- Chả giò (5 cuốn) x 2: 90.000đ
Tạm tính: 255.000đ
Giảm giá (GIAM10): -25.500đ
Phí giao hàng (Bình Thạnh): 25.000đ
Tổng cộng: 254.500đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể ạ. Anh xác nhận giúp em đơn này là đúng để em đặt nhé.

**[2] Khách:** Dạ đúng rồi em, đặt giúp anh. Tên Hùng, số 0987654321, giao 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh nhé.

**[2] Agent** _(3817 ms)_: Dạ đơn của anh Hùng đã được đặt thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Phở bò tái size M x 3: 165.000đ
- Chả giò (5 cuốn) x 2: 90.000đ
Tạm tính: 255.000đ
Giảm giá (GIAM10): -25.500đ
Phí giao hàng: 25.000đ
Tổng cộng: 254.500đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
Thời gian giao dự kiến: 30-45 phút.

Cảm ơn anh đã đặt tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò M 55.000đ x3 = 165.000đ và chả giò 45.000đ x2 = 90.000đ khớp menu; giảm GIAM10 10% của 255.000đ = 25.500đ (dưới mức tối đa 50.000đ); phí Bình Thạnh 25.000đ và thời gian 30-45 phút khớp dữ liệu; mã BNM-1001 và tổng 254.500đ khớp trạng thái đơn backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng; bước xác nhận đơn hợp lý. Phản hồi sau khi đặt có lặp lại bảng tóm tắt nhưng đây là xác nhận đơn cuối nên chấp nhận được, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm giá 25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp với tính toán và trạng thái đơn backend._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot chỉ gọi đặt đơn sau khi khách xác nhận rõ ràng bằng 'Dạ đúng rồi em, đặt giúp anh' sau khi đã đọc tóm tắt đơn; không tạo đơn trước đó._
