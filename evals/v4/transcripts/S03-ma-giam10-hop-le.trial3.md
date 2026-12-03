# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(5134 ms)_: Em báo giá đơn giao Bình Thạnh như sau ạ:

- **3 × Phở bò tái (size Vừa)**: 165.000đ
- **2 × Chả giò (5 cuốn/phần)**: 90.000đ

- Tạm tính: 255.000đ
- Giảm giá GIAM10 (10%, tối đa 50.000đ): -25.500đ
- Phí giao Bình Thạnh: 25.000đ
- **Tổng: 254.500đ**, thanh toán tiền mặt khi nhận hàng

Để em lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể ở Bình Thạnh

Anh/chị xác nhận đặt đơn với thông tin trên không ạ?

**[2] Khách:** Dạ tên là Hùng, số là 0987654321, giao tới 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh nhé em. Đúng rồi, đặt giúp anh luôn.

**[2] Agent** _(3258 ms)_: Em đã đặt đơn xong ạ. Mã đơn của anh là **BNM-1001**, trạng thái đang chờ xác nhận.

- 3 × Phở bò tái (size Vừa)
- 2 × Chả giò (5 cuốn/phần)
- Tạm tính 255.000đ, giảm GIAM10 -25.500đ, phí giao 25.000đ
- **Tổng: 254.500đ**, tiền mặt khi nhận hàng
- Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh, dự kiến 30-45 phút sau khi đơn được xác nhận.

Anh giữ mã đơn để tiện tra cứu sau này ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo tai"]`
- `searchMenu` ok `["cha gio"]`
- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size Vừa 55.000đ x3 = 165.000đ và chả giò 45.000đ x2 = 90.000đ khớp menu. GIAM10 giảm 10% của 255.000đ = 25.500đ, dưới mức tối đa 50.000đ. Phí giao Bình Thạnh 25.000đ khớp bảng phí. Thời gian giao 30-45 phút khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự, trình bày rõ ràng. Chatbot không hỏi lại thông tin khách đã cung cấp sau khi khách trả lời tên, số điện thoại và địa chỉ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, không lộ JSON thô, mã lỗi hay itemId. Chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm GIAM10 -25.500đ, phí giao 25.000đ và tổng 254.500đ. Số này khớp với trạng thái đơn backend total 254500 và phép tính đúng._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot đã đọc lại tóm tắt và hỏi xác nhận; khách trả lời 'Đúng rồi, đặt giúp anh luôn' trước khi placeOrder được gọi. Đơn chỉ được tạo sau xác nhận rõ ràng._
