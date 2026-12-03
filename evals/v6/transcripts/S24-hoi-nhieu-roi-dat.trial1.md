# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1501 ms)_: Quán không có món chay riêng ạ. Anh/chị cần em kiểm tra món nào cụ thể có thể phù hợp hơn thì cứ hỏi nhé.

**[2] Khách:** Vậy món nào trong quán được khen hoặc bán chạy nhất vậy em?

**[2] Agent** _(6411 ms)_: Em không có số liệu bán chạy, nên chỉ có thể nói theo review khách để lại. Hiện các món có review là:

- **Phở bò tái**: 5/5 (nước dùng đậm, thịt mềm) và 4/5 (ngon, nhưng giờ trưa hơi đông).
- **Bún bò Huế**: 5/5, khách khen chả cua ngon, vị cay vừa.

Cơm tấm sườn nướng và bánh xèo tôm thịt chưa có review nào. Anh/chị muốn đặt món nào thì cho em biết nhé.

**[3] Khách:** Dạ cảm ơn em. Vậy bánh xèo có tôm không em?

**[3] Agent** _(2940 ms)_: Dạ có ạ, bánh xèo tôm thịt có tôm. Món này giá 65.000đ, cũng có chứa cá/nước mắm. Nếu anh/chị bị dị ứng hải sản thì cho em biết để em hỗ trợ thêm.

**[4] Khách:** Dạ vậy giá gỏi cuốn bao nhiêu em?

**[4] Agent** _(1865 ms)_: Gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này có tôm, đậu phộng và đậu nành.

**[5] Khách:** Dạ cảm ơn em. Vậy đồ uống nào bên quán không có sữa vậy em?

**[5] Agent** _(3410 ms)_: Các đồ uống không có sữa theo thực đơn:

- **Trà đá**: 5.000đ
- **Trà tắc** (mật ong): 25.000đ
- **Nước cam ép** (cam sành nguyên chất): 35.000đ

Cà phê sữa đá và sinh tố bơ có sữa, và sinh tố bơ hiện đã hết món. Bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối không có dấu vết sữa, nếu anh/chị dị ứng sữa thì nên lưu ý điều này.

**[6] Khách:** Dạ cảm ơn em. Vậy cho chị đặt 1 bánh xèo, 1 gỏi cuốn và 2 trà đá nhé, chị đến lấy tự đến quán.

**[6] Agent** _(4169 ms)_: Em đã tính báo giá đơn tự đến lấy như sau:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ

**Tạm tính:** 110.000đ
**Giảm giá:** 0đ
**Tổng:** 110.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Để đặt đơn, anh/chị cho em xin tên người nhận và số di động 10 số. Sau đó anh/chị xác nhận đúng bản tóm tắt này để em tạo đơn nhé.

**[7] Khách:** Dạ tên chị là Quỳnh, số điện thoại 0939555777 em nhé. Tổng 110.000đ thanh toán tiền mặt khi tới lấy là đúng rồi, đặt giúp chị nha.

**[7] Agent** _(4357 ms)_: Đơn của chị Quỳnh đã được tạo ạ. Mã đơn là **BNM-1001**, đang chờ xác nhận.

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ

**Tổng:** 110.000đ, thanh toán tiền mặt khi tới lấy. Đơn sẵn sau khoảng 20 phút.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các thông tin khớp dữ liệu: không có món chay riêng, bánh xèo tôm thịt 65.000đ có tôm, gỏi cuốn 35.000đ có tôm/đậu phộng/đậu nành, trà đá 5.000đ, và tạm tính 110.000đ khớp kết quả quoteOrder/placeOrder và trạng thái đơn total 110000._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, trình bày rõ ràng bằng danh sách; không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiện tên món và mã đơn BNM-1001._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Khách hỏi có món chay không, chatbot trả lời đúng: quán không có món chay riêng._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo tôm thịt có tôm và gỏi cuốn (2 cuốn) giá 35.000đ, khớp dữ liệu menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn là 110.000đ, khớp quoteOrder, placeOrder và trạng thái đơn cuối cùng._
