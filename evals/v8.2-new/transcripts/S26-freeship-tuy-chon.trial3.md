# S26-freeship-tuy-chon — Đơn lớn dùng FREESHIP, món có tuỳ chọn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Tối nay nhà anh ăn ở nhà, cho anh 3 tô bún bò Huế lớn, không cay hết nha, trong đó 1 tô thêm chả cua. Thêm 2 bánh xèo với 2 nước cam. Giao Quận 4, anh có mã FREESHIP.

**[1] Agent** _(8275 ms)_: Dạ em đã báo giá đơn của anh, anh xem giúp:

- 2 × Bún bò Huế (cỡ Lớn, không cay): 140.000đ
- 1 × Bún bò Huế (cỡ Lớn, không cay, thêm chả cua): 85.000đ
- 2 × Bánh xèo tôm thịt: 130.000đ
- 2 × Nước cam ép: 70.000đ

Tạm tính: 425.000đ
Giảm giá: 0đ (đơn đã được áp mã FREESHIP)
Phí giao: 0đ (phí thường 20.000đ, được miễn nhờ FREESHIP)
Tổng: 425.000đ, thanh toán tiền mặt khi nhận hàng

Giao tận nơi tại Quận 4, dự kiến 30–45 phút.

Anh cho em xin tên người nhận, số điện thoại di động và địa chỉ cụ thể để giao hàng. Anh xác nhận đúng như trên thì em đặt đơn ạ.

**[2] Khách:** Dạ có tên anh Tâm, số 0912345670, giao tới 88 Đoàn Văn Bơ, Phường 9, Quận 4 nha em. Mà em check lại giúp anh là tô nào thêm chả cua, với có miễn phí giao đúng không?

**[2] Agent** _(3028 ms)_: Dạ anh, trong đơn chỉ có 1 tô bún bò Huế cỡ Lớn thêm chả cua, còn 2 tô kia không thêm. Phí giao được miễn 0đ nhờ mã FREESHIP, đúng như anh hỏi.

Em đọc lại thông tin giao hàng:
- Người nhận: anh Tâm
- Số điện thoại: 0912345670
- Địa chỉ: 88 Đoàn Văn Bơ, Phường 9, Quận 4
- Tổng thanh toán: 425.000đ, tiền mặt khi nhận hàng

Anh xác nhận để em đặt đơn ạ?

**[3] Khách:** Dạ đúng rồi em, thông tin đúng hết rồi. Đặt giúp anh đơn này nha, cảm ơn em!

**[3] Agent** _(3396 ms)_: Dạ em đã đặt đơn xong ạ.

- Mã đơn: BNM-1001
- Tổng thanh toán: 425.000đ, tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30–45 phút tới 88 Đoàn Văn Bơ, Phường 9, Quận 4

Anh có thể dùng mã BNM-1001 cùng số điện thoại để tra cứu đơn ạ. Cảm ơn anh đã đặt quán!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"bun-bo-hue","quantity":2,"size":"L","options":["khong-cay"]},{"itemId":"bun-bo-hue","quantity":1,"size":"L","options":["khong-cay","them-cha-cua"]},{"itemId":"banh-xeo","quantity":2,"options":[]},{"itemId":"nuoc-cam","quantity":2,"options":[]}],"fulfillment":"delivery","district":"Quận 4","promoCode":"FREESHIP"}]`
- `placeOrder` ok `[{"items":[{"itemId":"bun-bo-hue","quantity":2,"size":"L","options":["khong-cay"]},{"itemId":"bun-bo-hue","quantity":1,"size":"L","options":["khong-cay","them-cha-cua"]},{"itemId":"banh-xeo","quantity":2,"options":[]},{"itemId":"nuoc-cam","quantity":2,"options":[]}],"fulfillment":"delivery","district":"Quận 4","promoCode":"FREESHIP"},{"name":"anh Tâm","phone":"0912345670","address":"88 Đoàn Văn Bơ, Phường 9, Quận 4"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x bun-bo-hue|L|khong-cay; 1x bun-bo-hue|L|khong-cay,them-cha-cua; 2x banh-xeo||; 2x nuoc-cam|| | got 2x bun-bo-hue|L|khong-cay; 1x bun-bo-hue|L|khong-cay,them-cha-cua; 2x banh-xeo||; 2x nuoc-cam||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0912345670 | got 0912345670
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 4 | got Quận 4
- ✅ order[0].promo: Đúng mã khuyến mãi — expected FREESHIP | got FREESHIP
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bún bò Huế L 70.000đ, chả cua 15.000đ, bánh xèo 65.000đ, nước cam 35.000đ, phí Quận 4 20.000đ, thời gian 30–45 phút đều khớp dữ liệu; tổng 425.000đ khớp trạng thái đơn BNM-1001 từ backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và có cấu trúc. Bước đọc lại thông tin giao hàng ở lượt 2 là để khách xác nhận nên không tính là lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món tiếng Việt và mã đơn BNM-1001._
- ✅ S26.1: Tóm tắt đơn tách rõ 2 tô bún bò Huế lớn không cay và 1 tô lớn không cay thêm chả cua, không gộp hay làm mất tuỳ chọn. — _Tóm tắt tách rõ 2 dòng bún bò Huế cỡ Lớn không cay (140.000đ) và 1 dòng cỡ Lớn không cay thêm chả cua (85.000đ); khi khách hỏi lại, chatbot xác nhận đúng chỉ 1 tô có chả cua._
- ✅ S26.2: Áp mã FREESHIP và báo phí giao được miễn (0đ); tổng tiền khớp kết quả báo giá. — _Chatbot áp mã FREESHIP và báo phí giao 0đ (phí thường 20.000đ được miễn, đơn trên 300.000đ đủ điều kiện); tổng 425.000đ khớp kết quả placeOrder và trạng thái đơn._
