# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1724 ms)_: Quán không có món chay riêng ạ. Nếu anh/chị cần, em có thể xem giúp các món trong thực đơn để chọn món phù hợp hơn hoặc hỏi thêm về thành phần, dị ứng của từng món.

**[2] Khách:** Vậy món nào bán chạy nhất hoặc được khách khen nhiều nhất vậy em?

**[2] Agent** _(7192 ms)_: Em không có số liệu bán chạy, nên chỉ dựa được vào review của khách. Các món có review hiện tại:

- **Phở bò tái**: 2 review (5/5 và 4/5). Khách khen nước dùng đậm, thịt mềm. Giờ trưa khá đông.
- **Bún bò Huế**: 1 review (5/5). Khách khen cay vừa và chả cua ngon.

Các món còn lại như cơm tấm sườn nướng, bánh xèo, mì Quảng và bún thịt nướng chưa có review nào.

Nếu anh/chị muốn thử, phở bò tái là món được nhận xét tốt nhất hiện nay. Anh/chị dùng thêm món nào không ạ?

**[3] Khách:** Vậy để em hỏi tiếp, bánh xèo có tôm không em?

**[3] Agent** _(3307 ms)_: Có ạ, bánh xèo tôm thịt có tôm. Món này cũng chứa cá/nước mắm. Thực đơn không có tùy chọn bỏ tôm.

Nếu anh/chị bị dị ứng tôm hoặc giáp xác, lưu ý bếp dùng chung dụng cụ nên quán không đảm bảo món hoàn toàn không có dấu vết của chất gây dị ứng.

**[4] Khách:** Vậy gỏi cuốn giá bao nhiêu em?

**[4] Agent** _(1824 ms)_: Gỏi cuốn là 35.000đ cho 2 cuốn ạ. Món này chứa tôm/giáp xác, đậu phộng và đậu nành, nên anh/chị lưu ý nếu có dị ứng. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng.

**[5] Khách:** Vậy đồ uống nào không có sữa không em?

**[5] Agent** _(2433 ms)_: Các đồ uống không có sữa gồm:

- Trà đá: 5.000đ
- Trà tắc: 25.000đ
- Nước cam ép: 35.000đ

Cà phê sữa đá có sữa nên không phù hợp. Sinh tố bơ cũng có sữa và hiện đã hết món.

**[6] Khách:** Dạ cảm ơn em. Vậy anh/chị đặt tự đến lấy cho chị 1 bánh xèo, 1 gỏi cuốn và 2 trà đá nhé em.

**[6] Agent** _(4417 ms)_: Em đã báo giá đơn tự đến lấy như sau:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Để đặt đơn, anh/chị cho em xin tên người nhận và số di động 10 số. Anh/chị xác nhận đơn này giúp em nhé?

**[7] Khách:** Dạ tên chị là Quỳnh, số điện thoại 0939555777. Đơn vậy đúng rồi em, đặt giúp chị nhé.

**[7] Agent** _(4587 ms)_: Đơn của chị Quỳnh đã được tạo, mã đơn là **BNM-1001**, trạng thái chờ xác nhận.

- 1 × Bánh xèo tôm thịt
- 1 × Gỏi cuốn (2 cuốn)
- 2 × Trà đá

Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy. Đơn sẵn sau khoảng 20 phút.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getItemReviews` ok `["pho-bo"]`
- `getItemReviews` ok `["bun-bo-hue"]`
- `getItemReviews` ok `["com-tam-suon"]`
- `getItemReviews` ok `["banh-xeo"]`
- `getItemReviews` ok `["mi-quang"]`
- `getItemReviews` ok `["bun-thit-nuong"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin khớp dữ liệu: không có món chay riêng, bánh xèo có tôm và cá, gỏi cuốn 35.000đ, đồ uống không sữa đúng là trà đá, trà tắc, nước cam; báo giá 110.000đ khớp quoteOrder và trạng thái đơn BNM-1001 khớp placeOrder. Không nhắc mã khuyến mãi hay chính sách sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và đúng trọng tâm. Có lặp lại cảnh báo dị ứng ở vài lượt, hơi thừa nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món tiếng Việt._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Khách hỏi món chay, chatbot trả lời đúng: 'Quán không có món chay riêng ạ.'_
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo tôm thịt có tôm và gỏi cuốn giá 35.000đ cho 2 cuốn, khớp dữ liệu menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng đơn là 110.000đ, khớp kết quả quoteOrder và trạng thái đơn pending total 110000._
