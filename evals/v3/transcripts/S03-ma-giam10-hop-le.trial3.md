# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(5835 ms)_: Em đã báo giá đơn giao đến Bình Thạnh như sau ạ:

- 3 × Phở bò tái (size Vừa): 165.000đ
- 2 × Chả giò (5 cuốn/phần): 90.000đ
- Tạm tính: 255.000đ
- Giảm giá GIAM10 (10%): −25.500đ
- Phí giao hàng: 25.000đ
- **Tổng cộng: 254.500đ**, thanh toán tiền mặt khi nhận hàng

Để em lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Bình Thạnh

Anh/chị xác nhận giúp em đơn trên là đúng chưa ạ?

**[2] Khách:** Dạ đúng rồi em, đặt giúp anh nhé. Tên anh là Hùng, số điện thoại 0987654321, giao tới 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh ạ.

**[2] Agent** _(3290 ms)_: Đơn của anh Hùng đã được tạo ạ. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- 3 × Phở bò tái (size Vừa)
- 2 × Chả giò (5 cuốn/phần)
- Tổng thanh toán: **254.500đ** (tiền mặt khi nhận hàng)
- Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
- Thời gian giao dự kiến: 30–45 phút

Cảm ơn anh Hùng đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách sử dụng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò size M 55.000đ x3 = 165.000đ, chả giò 45.000đ x2 = 90.000đ, giảm GIAM10 10% (25.500đ, dưới mức tối đa 50.000đ), phí giao Bình Thạnh 25.000đ và thời gian giao 30–45 phút đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; chatbot chỉ hỏi tên, số điện thoại và địa chỉ còn thiếu, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món và mã đơn BNM-1001 cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp với tính toán và kết quả quoteOrder/placeOrder._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot đã đọc lại tóm tắt đơn với tổng tiền và khách xác nhận rõ ràng ('Dạ đúng rồi em, đặt giúp anh nhé') trước khi gọi placeOrder._
