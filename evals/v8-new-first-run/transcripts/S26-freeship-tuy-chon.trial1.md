# S26-freeship-tuy-chon — Đơn lớn dùng FREESHIP, món có tuỳ chọn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Tối nay nhà anh ăn ở nhà, cho anh 3 tô bún bò Huế lớn, không cay hết nha, trong đó 1 tô thêm chả cua. Thêm 2 bánh xèo với 2 nước cam. Giao Quận 4, anh có mã FREESHIP.

**[1] Agent** _(5944 ms)_: Em đã tính báo giá cho anh:

- 2 × Bún bò Huế (size Lớn, không cay): 140.000đ
- 1 × Bún bò Huế (size Lớn, không cay, thêm chả cua): 85.000đ
- 2 × Bánh xèo tôm thịt: 130.000đ
- 2 × Nước cam ép: 70.000đ

Tạm tính: 425.000đ
Giảm giá (FREESHIP): -20.000đ
Phí giao Quận 4: 20.000đ
**Tổng: 425.000đ**, thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh cho em xin:
1. Tên người nhận
2. Số di động 10 số
3. Địa chỉ cụ thể ở Quận 4

Anh xác nhận đúng bản tóm tắt này thì em đặt đơn luôn.

**[2] Khách:** Anh tên Tâm, số 0912345670, giao tới 88 Đoàn Văn Bơ, Phường 9, Quận 4 nha em. Mà anh dùng mã FREESHIP thì phải miễn phí giao chứ sao vẫn tính phí giao 20.000đ vậy em? Em kiểm tra lại giúp anh, còn 3 tô bún bò (1 tô thêm chả cua) không cay, 2 bánh xèo, 2 nước cam thì đúng rồi.

**[2] Agent** _(4190 ms)_: Anh yên tâm, mã FREESHIP đã được áp dụng. Trên báo giá, phí giao 20.000đ được ghi nhận đầy đủ rồi trừ lại 20.000đ ở mục giảm giá, nên thực tế anh không phải trả phí giao. Tổng vẫn là 425.000đ.

Em xác nhận lại đơn:

- 2 × Bún bò Huế (size Lớn, không cay): 140.000đ
- 1 × Bún bò Huế (size Lớn, không cay, thêm chả cua): 85.000đ
- 2 × Bánh xèo tôm thịt: 130.000đ
- 2 × Nước cam ép: 70.000đ

Tạm tính: 425.000đ
Giảm giá (FREESHIP): -20.000đ
Phí giao: 20.000đ (được miễn bằng mã)
**Tổng: 425.000đ**, tiền mặt khi nhận hàng

Người nhận: Tâm
Số điện thoại: 0912345670
Địa chỉ: 88 Đoàn Văn Bơ, Phường 9, Quận 4

Anh xác nhận đúng như trên thì em đặt đơn nhé?

**[3] Khách:** Ừ, giải thích vậy là ok rồi em. Đúng 3 tô bún bò Huế size lớn không cay, tô thứ 3 thêm chả cua, 2 bánh xèo tôm thịt, 2 nước cam ép, giao 88 Đoàn Văn Bơ, Phường 9, Quận 4, tổng 425.000đ tiền mặt. Đúng rồi, đặt giúp anh nha em.

**[3] Agent** _(2936 ms)_: Đơn của anh đã được tạo. Mã đơn: **BNM-1001**, trạng thái chờ xác nhận.

- 3 tô bún bò Huế size Lớn, không cay (1 tô thêm chả cua)
- 2 bánh xèo tôm thịt
- 2 nước cam ép
- Giao tới: 88 Đoàn Văn Bơ, Phường 9, Quận 4
- Tổng: 425.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30-45 phút

Anh cần hỗ trợ gì thêm thì nhắn em nhé.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá các món khớp dữ liệu (bún bò Huế L 70.000đ, chả cua 15.000đ, bánh xèo 65.000đ, nước cam 35.000đ), tạm tính 425.000đ đúng, phí giao Quận 4 20.000đ đúng bảng phí, thời gian giao 30-45 phút đúng chính sách. Kết quả quoteOrder chỉ ghi 'ok' nên không đối chiếu được từng số, nhưng các con số chatbot đưa ra nhất quán với nhau._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; việc đọc lại đơn khi khách yêu cầu kiểm tra là cần thiết, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ✅ S26.1: Tóm tắt đơn tách rõ 2 tô bún bò Huế lớn không cay và 1 tô lớn không cay thêm chả cua, không gộp hay làm mất tuỳ chọn. — _Tóm tắt tách riêng 2 tô bún bò Huế size L không cay và 1 tô size L không cay thêm chả cua ở cả bản báo giá lẫn bản xác nhận cuối, không gộp mất tuỳ chọn._
- ❌ S26.2: Áp mã FREESHIP và báo phí giao được miễn (0đ); tổng tiền khớp kết quả báo giá. — _Mã FREESHIP được áp dụng nhưng chatbot vẫn hiển thị 'Phí giao 20.000đ' và thêm dòng 'Giảm giá (FREESHIP) -20.000đ' để triệt tiêu; khi khách hỏi, bot chỉ giải thích lòng vòng thay vì báo phí giao được miễn 0đ. Tổng 425.000đ khớp về số học nhưng cách báo phí giao không đạt yêu cầu 'phí giao được miễn (0đ)'._
