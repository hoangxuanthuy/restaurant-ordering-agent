# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(4138 ms)_: Dạ, em báo giá đơn của anh như sau:

- 3 × Phở bò tái (size Vừa): 165.000đ
- 2 × Chả giò (5 cuốn/phần): 90.000đ

- Tạm tính: 255.000đ
- Giảm giá (GIAM10): -25.500đ
- Phí giao (Bình Thạnh): 25.000đ
- **Tổng: 254.500đ**, thanh toán tiền mặt khi nhận hàng

Để đặt đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Bình Thạnh
4. Ghi chú thêm nếu có

Anh xác nhận đúng bản tóm tắt này để em lên đơn nhé.

**[2] Khách:** Dạ ok em, anh cung cấp thông tin nhé: tên Hùng, SĐT 0987654321, địa chỉ 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh. Không ghi chú gì thêm.

**[2] Agent** _(4976 ms)_: Dạ, đơn của anh Hùng đã được tạo.

**Mã đơn: BNM-1001** (đang chờ xác nhận)
- 3 × Phở bò tái (size Vừa)
- 2 × Chả giò (5 cuốn/phần)
- Tổng: **254.500đ**, thanh toán tiền mặt khi nhận hàng
- Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
- Thời gian giao dự kiến: 30–45 phút

Anh giữ mã BNM-1001 để tra cứu hoặc huỷ đơn khi cần. Cảm ơn anh đã đặt món ở Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp menu: 3 × Phở bò tái size M = 165.000đ, 2 × Chả giò = 90.000đ. GIAM10 giảm 10% (25.500đ, dưới mức tối đa 50.000đ), phí Bình Thạnh 25.000đ, tổng 254.500đ khớp kết quả quoteOrder và trạng thái đơn pending, 30–45 phút đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, trình bày tóm tắt dễ đọc; chỉ hỏi các thông tin còn thiếu (tên, SĐT, địa chỉ, ghi chú) và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm giá -25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp với quy tắc GIAM10 và phí Bình Thạnh._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot đưa tóm tắt và hỏi xác nhận; khách trả lời 'Dạ ok em' rồi mới cung cấp thông tin và đơn mới được tạo (placeOrder sau đó), nên đơn được tạo sau khi khách xác nhận._
