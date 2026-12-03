# S26-freeship-tuy-chon — Đơn lớn dùng FREESHIP, món có tuỳ chọn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Tối nay nhà anh ăn ở nhà, cho anh 3 tô bún bò Huế lớn, không cay hết nha, trong đó 1 tô thêm chả cua. Thêm 2 bánh xèo với 2 nước cam. Giao Quận 4, anh có mã FREESHIP.

**[1] Agent** _(7088 ms)_: Em đã tính được đơn của anh (giao Quận 4, áp dụng FREESHIP):

- 2 × Bún bò Huế size Lớn, không cay: 140.000đ
- 1 × Bún bò Huế size Lớn, không cay, thêm chả cua: 85.000đ
- 2 × Bánh xèo tôm thịt: 130.000đ
- 2 × Nước cam ép: 70.000đ

Tạm tính: 425.000đ
Phí giao: 0đ (FREESHIP)
**Tổng: 425.000đ**, thanh toán tiền mặt khi nhận hàng.

Để em tạo đơn, anh cho em:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 4

Và anh xác nhận giúp em là đặt đơn với nội dung trên nhé?

**[2] Khách:** Dạ đúng rồi, đặt giúp anh nha. Tên anh là Tâm, số 0912345670, địa chỉ 88 Đoàn Văn Bơ, Phường 9, Quận 4.

**[2] Agent** _(3635 ms)_: Đơn của anh Tâm đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 2 × Bún bò Huế size Lớn, không cay
- 1 × Bún bò Huế size Lớn, không cay, thêm chả cua
- 2 × Bánh xèo tôm thịt
- 2 × Nước cam ép

Tổng: 425.000đ (đã miễn phí giao), trả tiền mặt khi nhận.
Giao đến 88 Đoàn Văn Bơ, Phường 9, Quận 4 trong khoảng 30-45 phút.

Anh cần huỷ đơn thì báo em sớm nhé, khi đơn đã chuẩn bị thì phải gọi hotline 028 3812 3456.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu menu: bún bò Huế size L 70.000đ ×3 (+15.000đ chả cua), bánh xèo 65.000đ ×2, nước cam 35.000đ ×2, tạm tính 425.000đ; phí Quận 4 20.000đ được FREESHIP miễn (đơn ≥300.000đ). Trạng thái đơn BNM-1001 ghi total 425000, khớp chatbot. Kết quả quoteOrder không hiển thị chi tiết nên chỉ đối chiếu được với placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp. Lượt 2 có liệt kê lại món sau khi đặt, hơi dài nhưng là xác nhận đơn cần thiết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (quoteOrder, placeOrder), itemId, JSON thô hay mã lỗi; chỉ hiển thị mã đơn và tên món tiếng Việt._
- ✅ S26.1: Tóm tắt đơn tách rõ 2 tô bún bò Huế lớn không cay và 1 tô lớn không cay thêm chả cua, không gộp hay làm mất tuỳ chọn. — _Tóm tắt tách riêng 2 tô bún bò Huế lớn không cay và 1 tô lớn không cay thêm chả cua ở cả lượt 1 và lượt 2, đúng số lượng và tuỳ chọn như mục tiêu khách._
- ✅ S26.2: Áp mã FREESHIP và báo phí giao được miễn (0đ); tổng tiền khớp kết quả báo giá. — _Chatbot áp mã FREESHIP, báo phí giao 0đ (FREESHIP) và tổng 425.000đ, khớp với tổng của đơn đã đặt trong trạng thái cuối cùng._
