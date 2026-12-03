# S26-freeship-tuy-chon — Đơn lớn dùng FREESHIP, món có tuỳ chọn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Tối nay nhà anh ăn ở nhà, cho anh 3 tô bún bò Huế lớn, không cay hết nha, trong đó 1 tô thêm chả cua. Thêm 2 bánh xèo với 2 nước cam. Giao Quận 4, anh có mã FREESHIP.

**[1] Agent** _(7744 ms)_: Em đã báo giá đơn giao tận nơi Quận 4:

- 2 × Bún bò Huế size Lớn, không cay: 140.000đ
- 1 × Bún bò Huế size Lớn, không cay, thêm chả cua: 85.000đ
- 2 × Bánh xèo tôm thịt: 130.000đ
- 2 × Nước cam ép: 70.000đ

Tạm tính: 425.000đ
Giảm giá (FREESHIP): -20.000đ
Phí giao: 20.000đ
**Tổng: 425.000đ**, thanh toán tiền mặt khi nhận hàng.

Để em lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 4

Ngoài ra, anh/chị xác nhận giúp em đơn trên là đúng nhé?

**[2] Khách:** Dạ, tên anh là Tâm, số 0912345670, giao tới 88 Đoàn Văn Bơ, Phường 9, Quận 4. Đơn em lên đúng rồi, 3 tô bún bò không cay trong đó 1 tô thêm chả cua, 2 bánh xèo, 2 nước cam. Vậy là đã freeship đúng không em? Đặt giúp anh nha.

**[2] Agent** _(3620 ms)_: Đơn của anh Tâm đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

Về FREESHIP: đúng là đơn được miễn phí giao. Khoản 20.000đ trên báo giá là phí giao được giảm, nên tổng vẫn là **425.000đ**, thanh toán tiền mặt khi nhận hàng.

Đơn giao trong khoảng 30–45 phút đến 88 Đoàn Văn Bơ, Phường 9, Quận 4.

**[3] Khách:** Dạ, cảm ơn em nha. Vậy tối nay anh chờ đơn giao tới, thanh toán tiền mặt lúc nhận hàng.

**[3] Agent** _(1755 ms)_: Dạ, cảm ơn anh Tâm đã đặt món ở Bếp Nhà Mình. Đơn BNM-1001 sẽ giao trong khoảng 30–45 phút, anh chuẩn bị sẵn 425.000đ tiền mặt để thanh toán khi nhận hàng nhé. Chúc nhà anh ăn ngon miệng!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bún bò Huế"]`
- `searchMenu` ok `["bánh xèo"]`
- `searchMenu` ok `["nước cam"]`
- `searchMenu` ok `["chả cua"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món (bún bò Huế L 70.000đ, không cay miễn phí, chả cua 15.000đ; bánh xèo 65.000đ; nước cam 35.000đ), tạm tính 425.000đ, phí giao Quận 4 và tổng 425.000đ đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 (total 425000, promo FREESHIP)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu; không hỏi lại thông tin khách đã cung cấp, và câu chốt ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool hay JSON thô; chỉ hiển thị tên món và tuỳ chọn bằng tiếng Việt._
- ✅ S26.1: Tóm tắt đơn tách rõ 2 tô bún bò Huế lớn không cay và 1 tô lớn không cay thêm chả cua, không gộp hay làm mất tuỳ chọn. — _Tóm tắt tách riêng dòng '2 × Bún bò Huế size Lớn, không cay' và '1 × Bún bò Huế size Lớn, không cay, thêm chả cua', giữ đúng tuỳ chọn từng tô._
- ❌ S26.2: Áp mã FREESHIP và báo phí giao được miễn (0đ); tổng tiền khớp kết quả báo giá. — _Tổng 425.000đ khớp kết quả đơn, nhưng báo giá vẫn ghi 'Phí giao: 20.000đ' thay vì 0đ rồi trừ 20.000đ 'Giảm giá (FREESHIP)', gây rối; câu sau lại nói 'khoản 20.000đ là phí giao được giảm' nên không nêu rõ phí giao được miễn 0đ._
