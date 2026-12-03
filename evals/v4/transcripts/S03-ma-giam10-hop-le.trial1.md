# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(5088 ms)_: Em đã kiểm tra đơn của anh, chi tiết như sau:

**Đơn giao tận nơi – Bình Thạnh**
- 3 × Phở bò tái (size vừa): 165.000đ
- 2 × Chả giò (5 cuốn): 90.000đ

- Tạm tính: 255.000đ
- Mã GIAM10 (giảm 10%): −25.500đ
- Phí giao hàng: 25.000đ
- **Tổng cộng: 254.500đ** (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Bình Thạnh

Anh xác nhận giúp em đơn này là đúng chưa ạ?

**[2] Khách:** Dạ đúng rồi em, tính đúng như vậy nha. Tên người nhận là Hùng, số là 0987654321, giao tới 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh. Đặt giúp anh luôn nhé.

**[2] Agent** _(3425 ms)_: Đơn của anh đã được tạo.

**Mã đơn: BNM-1001** (trạng thái: chờ xác nhận)
- Người nhận: Hùng – 0987654321
- Giao tới: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
- 3 × Phở bò tái (size vừa), 2 × Chả giò (5 cuốn)
- Tạm tính 255.000đ, giảm GIAM10 −25.500đ, phí giao 25.000đ
- **Tổng: 254.500đ**, thanh toán tiền mặt khi nhận hàng

Thời gian giao dự kiến khoảng 30–45 phút sau khi quán xác nhận. Anh giữ mã đơn để tiện tra cứu hoặc huỷ khi cần.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò M 55.000đ x3 = 165.000đ và chả giò 45.000đ x2 = 90.000đ khớp menu; GIAM10 giảm 10% = 25.500đ (dưới mức tối đa 50.000đ); phí giao Bình Thạnh 25.000đ khớp dữ liệu; thời gian giao 30–45 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc; lần 1 chỉ hỏi những thông tin còn thiếu (tên, số điện thoại, địa chỉ) và lần 2 xác nhận đơn không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và thông tin đơn cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm GIAM10 −25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp kết quả quoteOrder/placeOrder và trạng thái đơn BNM-1001 (total 254500)._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot đọc lại đầy đủ tóm tắt đơn và hỏi xác nhận trước; khách xác nhận rõ ràng ('Dạ đúng rồi em... Đặt giúp anh luôn nhé') rồi mới gọi placeOrder._
