# S26-freeship-tuy-chon — Đơn lớn dùng FREESHIP, món có tuỳ chọn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Tối nay nhà anh ăn ở nhà, cho anh 3 tô bún bò Huế lớn, không cay hết nha, trong đó 1 tô thêm chả cua. Thêm 2 bánh xèo với 2 nước cam. Giao Quận 4, anh có mã FREESHIP.

**[1] Agent** _(8874 ms)_: Dạ, em báo giá đơn giao tận nơi Quận 4 của anh như sau:

- 2 × Bún bò Huế (cỡ Lớn, không cay): 140.000đ
- 1 × Bún bò Huế (cỡ Lớn, không cay, thêm chả cua): 85.000đ
- 2 × Bánh xèo tôm thịt: 130.000đ
- 2 × Nước cam ép: 70.000đ

Tạm tính: 425.000đ
Giảm giá: 0đ
Phí giao: 0đ (mã FREESHIP miễn phí giao, thường 20.000đ)
Tổng: 425.000đ, thanh toán tiền mặt khi nhận hàng

Anh cho em xin tên người nhận, số di động, và địa chỉ cụ thể để giao. Nếu đúng các món trên, anh xác nhận để em đặt đơn.

**[2] Khách:** Dạ đúng rồi em. Tên người nhận là Tâm, số 0912345670, giao tới 88 Đoàn Văn Bơ, Phường 9, Quận 4. Tô thêm chả cua là 1 tô trong 3 tô bún bò nha em, đặt giúp anh luôn.

**[2] Agent** _(3507 ms)_: Dạ, em đã đặt đơn cho anh Tâm. Mã đơn là **BNM-1001**.

- Tổng: 425.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30-45 phút
- Địa chỉ: 88 Đoàn Văn Bơ, Phường 9, Quận 4

Cảm ơn anh đã đặt quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp menu: bún bò Huế L 70.000đ (2×140.000đ; 1 tô +chả cua 70.000+15.000=85.000đ), bánh xèo 65.000đ×2=130.000đ, nước cam 35.000đ×2=70.000đ, tạm tính 425.000đ. Phí giao Quận 4 là 20.000đ đúng dữ liệu, và tổng 425.000đ khớp placeOrder (total 425000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có bước đọc lại đơn và xin đúng thông tin cần thiết (tên, số, địa chỉ) mà không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S26.1: Tóm tắt đơn tách rõ 2 tô bún bò Huế lớn không cay và 1 tô lớn không cay thêm chả cua, không gộp hay làm mất tuỳ chọn. — _Tóm tắt tách riêng '2 × Bún bò Huế (cỡ Lớn, không cay)' và '1 × Bún bò Huế (cỡ Lớn, không cay, thêm chả cua)', đúng như kỳ vọng, không gộp hay mất tuỳ chọn._
- ✅ S26.2: Áp mã FREESHIP và báo phí giao được miễn (0đ); tổng tiền khớp kết quả báo giá. — _Mã FREESHIP được áp dụng (đơn giao Quận 4, tạm tính 425.000đ ≥ 300.000đ), phí giao 0đ được báo rõ, tổng 425.000đ khớp kết quả đặt đơn và trạng thái đơn._
