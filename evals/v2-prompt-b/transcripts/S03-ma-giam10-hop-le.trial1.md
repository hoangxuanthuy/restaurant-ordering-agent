# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(5767 ms)_: Dạ em báo giá đơn của anh/chị như sau:
- Phở bò tái size M (Vừa): 3 phần x 55.000đ = 165.000đ
- Chả giò (5 cuốn): 2 phần x 45.000đ = 90.000đ
- Tạm tính: 255.000đ
- Giảm giá GIAM10: -25.500đ
- Phí giao hàng Bình Thạnh: 25.000đ
- Tổng cộng: 254.500đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động 10 số (bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ.

**[2] Khách:** Dạ tên anh là Hùng, số điện thoại 0987654321, giao tới 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh em nhé.

**[2] Agent** _(3445 ms)_: Dạ em xin đọc lại thông tin đơn của anh Hùng:
- Phở bò tái size M (Vừa): 3 phần, 165.000đ
- Chả giò (5 cuốn): 2 phần, 90.000đ
- Tạm tính: 255.000đ
- Giảm giá GIAM10: -25.500đ
- Phí giao hàng Bình Thạnh: 25.000đ
- Tổng cộng: 254.500đ, thanh toán tiền mặt khi nhận hàng
- Người nhận: Hùng, SĐT 0987654321
- Địa chỉ giao: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh

Anh/chị xác nhận đặt đơn này giúp em nhé (ví dụ: "đúng rồi, đặt đi")? Thời gian giao dự kiến 30-45 phút ạ.

**[3] Khách:** Đúng rồi, đặt giúp anh nhé em. Cảm ơn em!

**[3] Agent** _(4272 ms)_: Dạ đơn của anh Hùng đã được đặt thành công ạ. Mã đơn của anh là BNM-1001, trạng thái chờ xác nhận.
- Phở bò tái size M (Vừa) x3: 165.000đ
- Chả giò (5 cuốn) x2: 90.000đ
- Tạm tính: 255.000đ
- Giảm giá GIAM10: -25.500đ
- Phí giao hàng Bình Thạnh: 25.000đ
- Tổng cộng: 254.500đ, thanh toán tiền mặt khi nhận hàng
- Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh

Thời gian giao dự kiến 30-45 phút. Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size M 55.000đ và chả giò 45.000đ khớp menu; GIAM10 giảm 10% của 255.000đ = 25.500đ, dưới mức tối đa 50.000đ; phí giao Bình Thạnh 25.000đ khớp bảng phí; các con số khớp kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; việc đọc lại tóm tắt đơn trước khi đặt là cần thiết theo chính sách. Phần tóm tắt lặp lại ở lượt 3 hơi dài nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo tạm tính 255.000đ, giảm GIAM10 -25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp đúng yêu cầu và kết quả backend._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot đọc lại đơn và hỏi xác nhận trước; khách trả lời 'Đúng rồi, đặt giúp anh nhé em' rồi mới gọi placeOrder, đúng thứ tự._
