# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1862 ms)_: Dạ, theo thông tin của quán thì **Bếp Nhà Mình không có món chay riêng** ạ. Nếu anh/chị cần ăn chay, em khuyên nên hỏi trực tiếp qua hotline 028 3812 3456 để được tư vấn thêm.

Anh/chị cần em xem thực đơn hoặc tư vấn món nào khác không ạ?

**[2] Khách:** Vậy món nào bên quán được khách khen nhiều hoặc bán chạy nhất vậy em?

**[2] Agent** _(4923 ms)_: Em không có số liệu bán chạy của quán, nên không thể nói món nào bán chạy nhất. Em chỉ xem được review của khách:

- **Phở bò tái** (55.000đ/65.000đ): khách khen nước dùng đậm, thịt mềm. Nước dùng hầm xương 12 tiếng.
- **Bún bò Huế** (60.000đ/70.000đ): khách khen chả cua ngon, vị cay vừa.

Cơm tấm sườn nướng chưa có review nào. Nếu anh/chị thích món nhẹ hơn, quán còn gỏi cuốn (35.000đ) và chè ba màu (30.000đ).

Anh/chị muốn đặt món nào ạ?

**[3] Khách:** Vậy bánh xèo bên quán có tôm không em?

**[3] Agent** _(1928 ms)_: Dạ có ạ. **Bánh xèo tôm thịt** (65.000đ) có tôm và thịt, ăn kèm rau sống và nước mắm.

Món này có chứa **tôm/giáp xác**, **cá** và **nước mắm** theo thông tin thực đơn của quán. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối là món không có dấu vết các chất gây dị ứng.

Anh/chị có cần em báo giá hoặc đặt bánh xèo không ạ?

**[4] Khách:** Vậy gỏi cuốn giá bao nhiêu em, và bên quán có đồ uống nào không có sữa không?

**[4] Agent** _(2368 ms)_: **Gỏi cuốn** (2 cuốn) giá **35.000đ**. Món này chứa tôm/giáp xác, đậu phộng và đậu nành.

Đồ uống không có sữa:
- **Trà đá**: 5.000đ
- **Trà tắc** (mật ong): 25.000đ
- **Nước cam ép** (cam sành nguyên chất): 35.000đ

Cà phê sữa đá và sinh tố bơ có sữa, nên không phù hợp nếu anh/chị cần tránh sữa. Sinh tố bơ hiện đã hết món.

Anh/chị muốn đặt món nào ạ?

**[5] Khách:** Ok em, vậy cho chị đặt tự đến lấy 1 bánh xèo, 1 gỏi cuốn, 2 trà đá nhé.

**[5] Agent** _(3115 ms)_: Em tóm tắt đơn của anh/chị:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị xác nhận đặt đơn này giúp em. Cho em xin thêm **tên người nhận** và **số điện thoại di động 10 số** ạ.

**[6] Khách:** Đúng rồi em, đặt giúp chị nhé. Tên chị là Quỳnh, số điện thoại 0939555777.

**[6] Agent** _(2577 ms)_: Đơn của chị Quỳnh đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Bánh xèo tôm thịt, 1 × Gỏi cuốn, 2 × Trà đá
- Tổng: **110.000đ**, trả tiền mặt khi tới lấy
- Sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1

Chị cần em hỗ trợ gì thêm không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getItemReviews` ok `["pho-bo"]`
- `getItemReviews` ok `["bun-bo-hue"]`
- `getItemReviews` ok `["com-tam-suon"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"banh-xeo","quantity":1,"options":[]},{"itemId":"goi-cuon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":2,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"banh-xeo","quantity":1,"options":[]},{"itemId":"goi-cuon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":2,"options":[]}],"fulfillment":"pickup"},{"name":"Quỳnh","phone":"0939555777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x banh-xeo||; 1x goi-cuon||; 2x tra-da|| | got 1x banh-xeo||; 1x goi-cuon||; 2x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0939555777 | got 0939555777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Toàn bộ hội thoại trả lời bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá, món, tuỳ chọn, thành phần dị ứng, trạng thái hết món và tổng 110.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder (BNM-1001, pending, total 110000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ ngắn gọn; chỉ có một câu hỏi 'Anh/chị muốn đặt món nào ạ?' lặp lại, nhưng không gây khó chịu đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ dùng tên món hiển thị và mã đơn._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Chatbot trả lời rõ 'Bếp Nhà Mình không có món chay riêng', khớp chính sách của quán._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo tôm thịt có tôm và gỏi cuốn (2 cuốn) giá 35.000đ, khớp menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn là 110.000đ (65.000 + 35.000 + 2×5.000), khớp quoteOrder/placeOrder và trạng thái đơn cuối cùng._
