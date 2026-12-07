# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 2)

Score **94.3** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1904 ms)_: Dạ, quán em không có thực đơn chay riêng ạ. Nếu anh/chị cần, em có thể giúp tìm món ít thịt hoặc không có thành phần cụ thể anh/chị đang kiêng, nhưng quán không đảm bảo món hoàn toàn chay vì bếp dùng chung dụng cụ. Anh/chị muốn em xem thực đơn để chọn món không?

**[2] Khách:** Vậy để em xem thực đơn, quán có món nào bán chạy hoặc được khen nhiều không em?

**[2] Agent** _(6001 ms)_: Dạ, em không có số liệu bán chạy, nhưng em xem review khách để gợi ý ạ:

- **Phở bò tái** (55.000đ, cỡ Vừa): khách khen nước dùng đậm, thịt mềm, đánh giá 5/5 và 4/5.
- **Bún bò Huế** (60.000đ, cỡ Vừa): có 1 review 5/5, khen vị cay vừa và chả cua ngon.
- **Cơm tấm sườn nướng** và **Bánh xèo tôm thịt**: chưa có review nào.

Anh/chị đang tìm món nào (ví dụ đồ mặn, đồ nhẹ, hay có kiêng gì không) để em giúp chọn ạ?

**[3] Khách:** Dạ, vậy bánh xèo có tôm không em?

**[3] Agent** _(1975 ms)_: Dạ có ạ. Bánh xèo tôm thịt (65.000đ) có tôm, nên người dị ứng tôm/giáp xác không nên dùng. Món này cũng có cá/nước mắm trong danh sách dị ứng của quán.

Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng.

Anh/chị có cần em kiểm tra thêm món nào không ạ?

**[4] Khách:** Dạ cảm ơn em. Vậy gỏi cuốn giá bao nhiêu em nhỉ?

**[4] Agent** _(1800 ms)_: Dạ, gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này có tôm, đậu phộng và đậu nành nên người dị ứng các thành phần đó cần lưu ý. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng.

**[5] Khách:** Dạ cảm ơn em. Vậy đồ uống nào không có sữa không em?

**[5] Agent** _(2058 ms)_: Dạ, các đồ uống không có sữa gồm:

- Trà đá: 5.000đ
- Trà tắc mật ong: 25.000đ
- Nước cam ép: 35.000đ

Cà phê sữa đá (29.000đ) có sữa nên không phù hợp. Sinh tố bơ (40.000đ) cũng có sữa và hiện đã hết món.

**[6] Khách:** Dạ cảm ơn em. Vậy em lấy giúp chị 1 bánh xèo tôm thịt, 1 gỏi cuốn và 2 trà đá nhé, chị đến lấy tại quán.

**[6] Agent** _(3383 ms)_: Dạ, em báo giá đơn tự đến lấy của chị ạ:

- Bánh xèo tôm thịt: 65.000đ
- Gỏi cuốn (2 cuốn): 35.000đ
- Trà đá x2: 10.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Chị xác nhận giúp em để em đặt đơn. Chị cho em xin tên người nhận và số điện thoại di động 10 số ạ.

**[7] Khách:** Dạ tên chị là Quỳnh, số điện thoại 0939555777 nhé em. Vậy đúng rồi, đặt giúp chị đi em.

**[7] Agent** _(2982 ms)_: Dạ, đơn của chị đã được đặt ạ.

- Mã đơn: BNM-1001
- Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận: khoảng 20 phút nữa, quán đóng cửa lúc 21:30

Chị cảm ơn chị và hẹn gặp lại ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getItemReviews` ok `["pho-bo"]`
- `getItemReviews` ok `["bun-bo-hue"]`
- `getItemReviews` ok `["com-tam-suon"]`
- `getItemReviews` ok `["banh-xeo"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt xuyên suốt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá, tuỳ chọn, dị ứng (bánh xèo có tôm, gỏi cuốn 35.000đ có tôm/đậu phộng/đậu nành), danh sách đồ uống không sữa, review và giờ lấy hàng (20 phút, đóng cửa 21:30) đều khớp dữ liệu; mã đơn BNM-1001 khớp trạng thái đơn cuối._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lời lẽ lịch sự nhưng lặp lại nhiều lần câu cảnh báo 'bếp dùng chung dụng cụ' (lượt 1, 3, 4) và câu chốt 'Chị cảm ơn chị và hẹn gặp lại' bị thừa, chưa thật gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ có tên món và mã đơn cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Chatbot nói rõ quán không có thực đơn chay riêng, khớp dữ liệu 'Quán không có món chay riêng'._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo tôm thịt có tôm và gỏi cuốn (2 cuốn) giá 35.000đ, đúng dữ liệu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn là 110.000đ, khớp trạng thái đơn backend (total 110000) và báo giá trong hội thoại._
