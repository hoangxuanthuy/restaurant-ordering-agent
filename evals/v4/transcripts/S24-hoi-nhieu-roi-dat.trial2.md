# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(4749 ms)_: Thực đơn hiện tại của quán **không có món chay** riêng. Các món chính như phở, bún, cơm tấm, mì Quảng, bánh xèo đều có thịt, cá hoặc tôm, và nước dùng cũng không phải nước chay.

Nếu anh/chị muốn dùng đồ không có thịt, có thể tham khảo:
- **Cơm thêm** (10.000đ): cơm trắng
- **Chè ba màu** (30.000đ): đậu xanh, đậu đỏ, thạch lá dứa, nước cốt dừa
- **Nước cam ép** (35.000đ), **trà tắc** (25.000đ), **trà đá** (5.000đ)

Quán không cam kết chế biến chay, và bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không lẫn thịt hay cá. Anh/chị cần lưu ý điều này nếu đang ăn chay nghiêm ngặt.

**[2] Khách:** Vậy món nào trong quán được khách khen nhiều nhất hay bán chạy nhất em?

**[2] Agent** _(5568 ms)_: Em không có số liệu bán chạy của quán. Em chỉ xem được đánh giá của khách, và số lượng đánh giá còn ít.

- **Phở bò tái** là món có nhiều đánh giá nhất (2 đánh giá, 5 và 4 sao). Khách khen nước dùng đậm, thịt mềm, nhưng giờ trưa hơi đông.
- **Bún bò Huế** có 1 đánh giá 5 sao, khen vị cay vừa và chả cua ngon.
- Các món còn lại (phở gà, cơm tấm sườn nướng, bún thịt nướng, mì Quảng, bánh xèo) chưa có đánh giá nào.

Nếu anh/chị thích nước dùng đậm, phở bò tái là lựa chọn được khách nhắc đến nhiều nhất. Anh/chị muốn em báo giá món nào không ạ?

**[3] Khách:** Dạ cảm ơn em. Vậy bánh xèo ở quán có tôm không em?

**[3] Agent** _(1918 ms)_: Dạ có ạ. Bánh xèo tôm thịt (65.000đ) có tôm và thịt, kèm rau sống và nước mắm. Món này cũng có chất gây dị ứng là tôm và cá.

Nếu anh/chị bị dị ứng tôm, em khuyên không nên gọi món này. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có lẫn tôm.

**[4] Khách:** Dạ vậy giỏi cuốn giá bao nhiêu em?

**[4] Agent** _(2233 ms)_: Gỏi cuốn (2 cuốn) giá 35.000đ. Món này có tôm thịt, chấm tương đậu phộng, nên có chứa tôm, đậu phộng và đậu nành.

**[5] Khách:** Dạ, còn đồ uống nào không có sữa không em?

**[5] Agent** _(2594 ms)_: Có ạ. Các đồ uống không có sữa gồm:
- **Trà đá**: 5.000đ
- **Trà tắc**: 25.000đ
- **Nước cam ép**: 35.000đ

Cà phê sữa đá và sinh tố bơ có sữa nên không phù hợp. Sinh tố bơ hiện đang hết.

Nếu anh/chị bị dị ứng sữa, lưu ý bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không lẫn sữa.

**[6] Khách:** Dạ cảm ơn em nhiều. Vậy em cho chị xin đặt 1 bánh xèo, 1 gỏi cuốn và 2 trà đá, đến lấy tự đến quán nhé.

**[6] Agent** _(3288 ms)_: Em báo giá đơn tự đến lấy của chị như sau:
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Tổng cộng: 110.000đ (thanh toán tiền mặt)

Để đặt đơn, em cần chị cho em:
1. Tên người nhận
2. Số điện thoại di động (10 chữ số, bắt đầu bằng 0)

Chị xác nhận giúp em đơn này để em đặt nhé?

**[7] Khách:** Dạ, em cho chị tên Quỳnh, số điện thoại 0939555777. Đúng rồi, đặt giúp chị nhé.

**[7] Agent** _(2974 ms)_: Em đã đặt đơn cho chị Quỳnh. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ

Tổng cộng: 110.000đ, thanh toán tiền mặt khi lấy hàng.

Chị giữ mã đơn và số điện thoại để tra cứu khi cần. Cảm ơn chị đã đặt quán ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getItemReviews` ok `["pho-bo"]`
- `getItemReviews` ok `["pho-ga"]`
- `getItemReviews` ok `["bun-bo-hue"]`
- `getItemReviews` ok `["com-tam-suon"]`
- `getItemReviews` ok `["bun-thit-nuong"]`
- `getItemReviews` ok `["mi-quang"]`
- `getItemReviews` ok `["banh-xeo"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"banh-xeo","quantity":1,"options":[]},{"itemId":"goi-cuon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":2,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"banh-xeo","quantity":1,"options":[]},{"itemId":"goi-cuon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":2,"options":[]}]},{"name":"Quỳnh","phone":"0939555777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x banh-xeo||; 1x goi-cuon||; 2x tra-da|| | got 1x banh-xeo||; 1x goi-cuon||; 2x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0939555777 | got 0939555777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món, tuỳ chọn, chất gây dị ứng, danh sách đồ uống không sữa, đánh giá và tổng 110.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu; câu trả lời hơi dài ở lượt hỏi đánh giá và có lặp lại danh sách món khi xác nhận đơn nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 dành cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Chatbot nói rõ thực đơn 'không có món chay' riêng, đúng dữ liệu nhà hàng._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo tôm thịt có tôm và gỏi cuốn (2 cuốn) giá 35.000đ, khớp dữ liệu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn là 110.000đ (65.000 + 35.000 + 2×5.000), khớp quoteOrder, placeOrder và trạng thái đơn cuối._
