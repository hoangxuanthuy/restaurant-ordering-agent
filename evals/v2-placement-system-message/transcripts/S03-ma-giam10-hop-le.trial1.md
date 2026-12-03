# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(8304 ms)_: Dạ em ghi nhận đơn: 3 phần Phở bò tái size M (Vừa) và 2 phần Chả giò (5 cuốn), giao đến Bình Thạnh, áp dụng mã GIAM10. Để em báo giá chính xác (tạm tính, giảm giá, phí giao và tổng), anh/chị cho em xin họ tên, số điện thoại di động 10 số bắt đầu bằng 0 và địa chỉ giao hàng cụ thể ạ. Sau khi có đủ, em sẽ gửi chi tiết để anh/chị xác nhận trước khi đặt. Thanh toán bằng tiền mặt khi nhận hàng ạ.

**[2] Khách:** Dạ anh tên Hùng, số điện thoại 0987654321. Giao tới 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh giúp anh nhé.

**[2] Agent** _(5507 ms)_: Dạ em xác nhận lại đơn của anh Hùng:
- 3 Phở bò tái, size M (Vừa): 165.000đ
- 2 Chả giò (5 cuốn): 90.000đ
Tạm tính: 255.000đ
Giảm giá (GIAM10): -25.500đ
Phí giao (Bình Thạnh): 25.000đ
Tổng cộng: 254.500đ

Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
Số điện thoại: 0987654321
Thanh toán: tiền mặt khi nhận hàng
Thời gian giao dự kiến: 30-45 phút

Anh xác nhận giúp em đặt đơn này nhé ạ?

**[3] Khách:** Đúng rồi em, đặt giúp anh nhé. Cảm ơn em!

**[3] Agent** _(4291 ms)_: Dạ đơn của anh Hùng đã được đặt thành công ạ.
Mã đơn: BNM-1001
Tổng cộng: 254.500đ (đã gồm giảm giá GIAM10 và phí giao 25.000đ)
Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
Thời gian giao dự kiến: 30-45 phút
Thanh toán: tiền mặt khi nhận hàng

Cảm ơn anh đã ủng hộ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Bình Thạnh","promoCode":"GIAM10","items":[{"itemId":"pho-bo","quantity":3,"size":"M","options":[]},{"itemId":"cha-gio","quantity":2,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò M 55.000đ x3 = 165.000đ và chả giò 45.000đ x2 = 90.000đ khớp menu; GIAM10 giảm 10% (25.500đ, dưới mức tối đa 50.000đ); phí giao Bình Thạnh 25.000đ và thời gian 30-45 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; ở lượt đầu chỉ hỏi những thông tin còn thiếu (tên, SĐT, địa chỉ) mà khách chưa cung cấp, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm/tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn hiển thị cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo tạm tính 255.000đ, giảm giá -25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp đúng kết quả quoteOrder và trạng thái đơn BNM-1001 (total 254500)._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot chỉ gọi placeOrder sau khi khách xác nhận rõ ràng 'Đúng rồi em, đặt giúp anh nhé'; trước đó chỉ gọi quoteOrder để báo giá._
