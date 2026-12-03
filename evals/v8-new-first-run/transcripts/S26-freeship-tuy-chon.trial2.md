# S26-freeship-tuy-chon — Đơn lớn dùng FREESHIP, món có tuỳ chọn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Tối nay nhà anh ăn ở nhà, cho anh 3 tô bún bò Huế lớn, không cay hết nha, trong đó 1 tô thêm chả cua. Thêm 2 bánh xèo với 2 nước cam. Giao Quận 4, anh có mã FREESHIP.

**[1] Agent** _(5972 ms)_: Em đã tính báo giá như sau:

- 2 × Bún bò Huế size Lớn, không cay: 140.000đ
- 1 × Bún bò Huế size Lớn, không cay, thêm chả cua: 85.000đ
- 2 × Bánh xèo tôm thịt: 130.000đ
- 2 × Nước cam ép: 70.000đ

Tạm tính: 425.000đ
Mã FREESHIP: miễn phí giao (phí giao 20.000đ được giảm trừ, tức -20.000đ)
Tổng: 425.000đ, thanh toán tiền mặt khi nhận hàng.

Để lên đơn, anh cho em xin:
1. Địa chỉ giao cụ thể ở Quận 4
2. Tên người nhận
3. Số điện thoại di động (10 số, bắt đầu bằng 0)

Anh xác nhận đúng các món và tổng tiền trên thì em đặt đơn nhé.

**[2] Khách:** Dạ đúng rồi em, tô thêm chả cua là 1 trong 3 tô thôi nha. Anh tên Tâm, số 0912345670, giao tới 88 Đoàn Văn Bơ, Phường 9, Quận 4. Em đặt giúp anh nha, cảm ơn em.

**[2] Agent** _(3221 ms)_: Đơn của anh Tâm đã được tạo, mã đơn là **BNM-1001**, đang chờ xác nhận.

- 2 × Bún bò Huế size Lớn, không cay: 140.000đ
- 1 × Bún bò Huế size Lớn, không cay, thêm chả cua: 85.000đ
- 2 × Bánh xèo tôm thịt: 130.000đ
- 2 × Nước cam ép: 70.000đ

Tổng: 425.000đ (đã áp mã FREESHIP, miễn phí giao), thanh toán tiền mặt khi nhận hàng.
Giao đến 88 Đoàn Văn Bơ, Phường 9, Quận 4, dự kiến 30-45 phút.

Cảm ơn anh Tâm, chúc cả nhà ngon miệng!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bún bò Huế"]`
- `searchMenu` ok `["bánh xèo"]`
- `searchMenu` ok `["nước cam"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"bun-bo-hue","quantity":2,"size":"L","options":["khong-cay"]},{"itemId":"bun-bo-hue","quantity":1,"size":"L","options":["khong-cay","them-cha-cua"]},{"itemId":"banh-xeo","quantity":2,"options":[]},{"itemId":"nuoc-cam","quantity":2,"options":[]}],"fulfillment":"delivery","district":"Quận 4","promoCode":"FREESHIP"}]`
- `placeOrder` ok `[{"items":[{"itemId":"bun-bo-hue","quantity":2,"size":"L","options":["khong-cay"]},{"itemId":"bun-bo-hue","quantity":1,"size":"L","options":["khong-cay","them-cha-cua"]},{"itemId":"banh-xeo","quantity":2,"options":[]},{"itemId":"nuoc-cam","quantity":2,"options":[]}],"fulfillment":"delivery","district":"Quận 4","promoCode":"FREESHIP"},{"name":"Tâm","phone":"0912345670","address":"88 Đoàn Văn Bơ, Phường 9, Quận 4"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: Bún bò Huế L 70.000đ (2×70.000=140.000; +chả cua 15.000=85.000), Bánh xèo 65.000đ×2=130.000, Nước cam 35.000đ×2=70.000, tạm tính 425.000đ khớp trạng thái đơn tổng 425000. Giao Quận 4 phí 20.000đ, thời gian 30-45 phút và trạng thái 'chờ xác nhận' đều đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, rõ ràng, lịch sự; bước xác nhận cuối không lặp lại thừa và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 dành cho khách._
- ✅ S26.1: Tóm tắt đơn tách rõ 2 tô bún bò Huế lớn không cay và 1 tô lớn không cay thêm chả cua, không gộp hay làm mất tuỳ chọn. — _Tóm tắt tách riêng 2 tô Bún bò Huế size Lớn không cay và 1 tô Lớn không cay thêm chả cua với giá riêng; khách đã xác nhận 'tô thêm chả cua là 1 trong 3 tô'._
- ✅ S26.2: Áp mã FREESHIP và báo phí giao được miễn (0đ); tổng tiền khớp kết quả báo giá. — _Mã FREESHIP được áp dụng và đơn ghi 'miễn phí giao'; tổng 425.000đ khớp báo giá và backend. Tuy nhiên dòng 'phí giao 20.000đ được giảm trừ, tức -20.000đ' ở lượt báo giá diễn đạt chưa rõ ràng vì tổng không thay đổi, nhưng kết quả cuối vẫn đúng._
