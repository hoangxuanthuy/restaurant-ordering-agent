# S26-freeship-tuy-chon — Đơn lớn dùng FREESHIP, món có tuỳ chọn (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** Tối nay nhà anh ăn ở nhà, cho anh 3 tô bún bò Huế lớn, không cay hết nha, trong đó 1 tô thêm chả cua. Thêm 2 bánh xèo với 2 nước cam. Giao Quận 4, anh có mã FREESHIP.

**[1] Agent** _(5872 ms)_: Em báo giá đơn của anh như sau:

**Giao tận nơi, Quận 4**
- 2 × Bún bò Huế size Lớn, không cay: 140.000đ
- 1 × Bún bò Huế size Lớn, không cay, thêm chả cua: 85.000đ
- 2 × Bánh xèo tôm thịt: 130.000đ
- 2 × Nước cam ép: 70.000đ

Tạm tính: 425.000đ
Giảm giá (FREESHIP): -20.000đ
Phí giao: 20.000đ
**Tổng: 425.000đ**, thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh cho em:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 4

Sau đó anh xác nhận giúp em (gõ "đồng ý") là em tạo đơn ngay.

**[2] Khách:** Ok em, anh là Tâm, số điện thoại 0912345670, giao về 88 Đoàn Văn Bơ, Phường 9, Quận 4 nha. Giá vậy được rồi, em tạo đơn giúp anh luôn.

**[2] Agent** _(3200 ms)_: Đơn của anh Tâm đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 × Bún bò Huế size Lớn, không cay
- 1 × Bún bò Huế size Lớn, không cay, thêm chả cua
- 2 × Bánh xèo tôm thịt
- 2 × Nước cam ép

Tổng: 425.000đ (đã gồm FREESHIP), trả tiền mặt khi nhận.
Giao đến 88 Đoàn Văn Bơ, Phường 9, Quận 4, dự kiến 30–45 phút.

Bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối món không dính chất gây dị ứng.

## Backend calls

- `getRestaurantInfo` ok `[]`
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
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món (70.000đ, 85.000đ, 65.000đ, 35.000đ), tạm tính 425.000đ, tổng 425.000đ và thời gian 30–45 phút đều khớp dữ liệu và backend. Tuy nhiên chatbot trình bày FREESHIP như 'Giảm giá -20.000đ' kèm 'Phí giao 20.000đ', trong khi FREESHIP trong dữ liệu là miễn phí giao hàng, không phải giảm giá, nên cách trình bày sai bản chất khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; phần tóm tắt lặp lại ở bước tạo đơn là hợp lý để xác nhận._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S26.1: Tóm tắt đơn tách rõ 2 tô bún bò Huế lớn không cay và 1 tô lớn không cay thêm chả cua, không gộp hay làm mất tuỳ chọn. — _Tóm tắt trước và sau khi đặt đều tách riêng 2 tô bún bò Huế size Lớn không cay và 1 tô size Lớn không cay thêm chả cua, không gộp và giữ đúng tuỳ chọn._
- ❌ S26.2: Áp mã FREESHIP và báo phí giao được miễn (0đ); tổng tiền khớp kết quả báo giá. — _Mã FREESHIP được áp dụng và tổng 425.000đ khớp với đơn, nhưng chatbot báo 'Phí giao: 20.000đ' thay vì 0đ và ghi giảm giá -20.000đ, nên không báo rõ phí giao được miễn; bước tạo đơn chỉ ghi 'đã gồm FREESHIP' mà không nói phí giao bằng 0._
