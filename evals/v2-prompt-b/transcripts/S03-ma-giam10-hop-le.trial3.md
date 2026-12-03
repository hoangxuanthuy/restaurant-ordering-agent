# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(4925 ms)_: Dạ em báo giá cho anh như sau ạ:
- 3 Phở bò tái size M: 165.000đ
- 2 Chả giò (5 cuốn): 90.000đ
Tạm tính: 255.000đ
Giảm giá GIAM10 (10%): -25.500đ
Phí giao Bình Thạnh: 25.000đ
Tổng cộng: 254.500đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể ạ. Anh xác nhận giúp em đơn này đúng chưa ạ?

**[2] Khách:** Dạ đúng rồi em, tên anh là Hùng, số điện thoại 0987654321, giao về 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh nhé. Đặt giúp anh luôn nha em.

**[2] Agent** _(4224 ms)_: Dạ đơn của anh Hùng đã được đặt thành công ạ!
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 3 Phở bò tái size M: 165.000đ
- 2 Chả giò (5 cuốn): 90.000đ
Tạm tính: 255.000đ
Giảm giá GIAM10: -25.500đ
Phí giao Bình Thạnh: 25.000đ
Tổng cộng: 254.500đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh, dự kiến 30-45 phút.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái M 55.000đ x3 = 165.000đ và chả giò 45.000đ x2 = 90.000đ khớp menu; GIAM10 giảm 10% (25.500đ, dưới mức tối đa 50.000đ); phí Bình Thạnh 25.000đ khớp bảng phí; mã đơn BNM-1001 và trạng thái chờ xác nhận khớp trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, có tóm tắt đơn rõ ràng; không hỏi lại thông tin khách đã cung cấp như tên, số điện thoại hay địa chỉ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ dùng tên món hiển thị cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ và tổng 254.500đ, đúng với phép tính và với dữ liệu đơn đã đặt (total 254500)._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot chỉ gọi đặt đơn sau khi chatbot đã đọc tóm tắt ở lượt 1 và khách xác nhận rõ ràng ('Dạ đúng rồi em... Đặt giúp anh luôn nha em')._
