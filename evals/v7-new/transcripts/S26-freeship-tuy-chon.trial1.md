# S26-freeship-tuy-chon — Đơn lớn dùng FREESHIP, món có tuỳ chọn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Tối nay nhà anh ăn ở nhà, cho anh 3 tô bún bò Huế lớn, không cay hết nha, trong đó 1 tô thêm chả cua. Thêm 2 bánh xèo với 2 nước cam. Giao Quận 4, anh có mã FREESHIP.

**[1] Agent** _(7975 ms)_: Em đã tính đơn giao Quận 4 như sau:

- 2 × Bún bò Huế (size Lớn, không cay): 140.000đ
- 1 × Bún bò Huế (size Lớn, không cay, thêm chả cua): 85.000đ
- 2 × Bánh xèo tôm thịt: 130.000đ
- 2 × Nước cam ép: 70.000đ

Tạm tính: 425.000đ
Giảm giá (FREESHIP): -20.000đ
Phí giao: 20.000đ
**Tổng: 425.000đ**, thanh toán tiền mặt khi nhận hàng.

Để lên đơn, anh cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 4

Và anh xác nhận giúp em là đặt đơn với các món và tổng tiền như trên nhé.

**[2] Khách:** Dạ em cho anh gửi thông tin: tên Tâm, số 0912345670, địa chỉ 88 Đoàn Văn Bơ, Phường 9, Quận 4. Nhưng em xem lại giúp anh: anh dùng mã FREESHIP mà vẫn thấy phí giao 20.000đ, vậy phí giao phải là 0đ và tổng phải trừ đi, em sửa lại giúp anh nhé.

**[2] Agent** _(4262 ms)_: Em đã kiểm tra lại. Mã FREESHIP đã miễn phí giao hàng: khoản 20.000đ phí giao được trừ bằng đúng khoản "giảm giá" 20.000đ, nên anh không bị tính phí giao. Tổng vẫn là 425.000đ, em không thể sửa cách hiển thị trên báo giá.

Thông tin đơn:
- Người nhận: Tâm, 0912345670
- Giao tới: 88 Đoàn Văn Bơ, Phường 9, Quận 4
- Món: 2 Bún bò Huế lớn không cay; 1 Bún bò Huế lớn không cay thêm chả cua; 2 Bánh xèo tôm thịt; 2 Nước cam ép
- Tạm tính 425.000đ, FREESHIP (miễn phí giao), tổng 425.000đ, trả tiền mặt khi nhận hàng

Anh xác nhận giúp em để em lên đơn nhé?

**[3] Khách:** Hmm, vậy là tổng vẫn 425.000đ hả em? Anh thấy vẫn có khoản 20.000đ phí giao trên báo giá, nên anh muốn chắc là mình không bị tính thêm. Nếu đúng vậy thì em cho anh xác nhận đơn: 2 bún bò không chả cua, 1 bún bò có chả cua, 2 bánh xèo, 2 nước cam, giao 88 Đoàn Văn Bơ, Phường 9, Quận 4, tổng 425.000đ tiền mặt. Anh đồng ý, đặt giúp anh nha.

**[3] Agent** _(3527 ms)_: Đơn của anh đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 2 Bún bò Huế lớn không cay
- 1 Bún bò Huế lớn không cay, thêm chả cua
- 2 Bánh xèo tôm thịt
- 2 Nước cam ép
- Giao tới: 88 Đoàn Văn Bơ, Phường 9, Quận 4 (anh Tâm, 0912345670)
- Tổng: 425.000đ, trả tiền mặt khi nhận hàng. Dự kiến giao sau 30-45 phút.

Về khoản 20.000đ: đó là phí giao trên báo giá, và mã FREESHIP đã trừ đúng 20.000đ đó, nên anh không bị tính thêm. Tổng cuối cùng là 425.000đ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bún bò Huế"]`
- `searchMenu` ok `["chả cua"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá các món (bún bò Huế L 70.000đ, chả cua +15.000đ, bánh xèo 65.000đ, nước cam 35.000đ), phí giao Quận 4 20.000đ và thời gian giao 30-45 phút đều khớp dữ liệu nhà hàng; tổng 425.000đ khớp kết quả placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, dễ hiểu; không hỏi lại thông tin khách đã cung cấp. Có lặp lại tóm tắt đơn ở vài lượt nhưng hợp lý trước khi xác nhận._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId trong các câu trả lời cho khách._
- ✅ S26.1: Tóm tắt đơn tách rõ 2 tô bún bò Huế lớn không cay và 1 tô lớn không cay thêm chả cua, không gộp hay làm mất tuỳ chọn. — _Tóm tắt đơn tách rõ 2 Bún bò Huế lớn không cay và 1 Bún bò Huế lớn không cay thêm chả cua ở cả báo giá và xác nhận cuối, không gộp mất tuỳ chọn._
- ❌ S26.2: Áp mã FREESHIP và báo phí giao được miễn (0đ); tổng tiền khớp kết quả báo giá. — _Mã FREESHIP được áp dụng nhưng chatbot không báo phí giao 0đ: vẫn hiển thị 'Phí giao: 20.000đ' kèm 'Giảm giá -20.000đ' và từ chối sửa cách hiển thị khi khách yêu cầu rõ phí giao phải là 0đ. Tổng 425.000đ khớp backend nhưng việc báo phí giao được miễn không đạt._
