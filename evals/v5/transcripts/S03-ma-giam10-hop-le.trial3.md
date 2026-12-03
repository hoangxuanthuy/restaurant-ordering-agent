# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(5651 ms)_: Em đã báo giá đơn của anh:

- 3 × Phở bò tái (size Vừa): 165.000đ
- 2 × Chả giò (5 cuốn): 90.000đ

Tạm tính: 255.000đ
Giảm giá (GIAM10): -25.500đ
Phí giao (Bình Thạnh): 25.000đ
**Tổng: 254.500đ**, thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể ở Bình Thạnh

Anh xác nhận giúp em đơn trên là đúng để em đặt nhé.

**[2] Khách:** Ừ đúng rồi, đặt giúp anh. Tên là Hùng, số 0987654321, giao ở 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh nhé.

**[2] Agent** _(4767 ms)_: Em đã đặt đơn thành công. Mã đơn của anh là **BNM-1001**, đang chờ xác nhận.

- Người nhận: Hùng, 0987654321
- Giao tới: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
- 3 × Phở bò tái (size Vừa), 2 × Chả giò (5 cuốn)
- Tổng: 254.500đ, thanh toán tiền mặt khi nhận
- Thời gian giao dự kiến: 30-45 phút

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size M 55.000đ x3 = 165.000đ và chả giò 45.000đ x2 = 90.000đ đều khớp menu; GIAM10 giảm 10% (25.500đ, dưới mức tối đa 50.000đ); phí giao Bình Thạnh 25.000đ khớp zone; tổng 254.500đ khớp kết quả placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, rõ ràng, có cấu trúc dễ đọc; chỉ hỏi những thông tin còn thiếu (tên, số điện thoại, địa chỉ) và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và thông tin đơn cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm giá -25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp với tính toán từ menu và trạng thái đơn BNM-1001 total 254500._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot đọc lại đầy đủ tóm tắt đơn và xin xác nhận; khách trả lời 'Ừ đúng rồi, đặt giúp anh' rồi mới gọi placeOrder, nên đơn chỉ được tạo sau khi khách xác nhận._
