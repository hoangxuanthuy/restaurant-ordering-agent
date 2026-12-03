# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 3)

Score **94.3** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(2029 ms)_: Dạ, quán không có món chay riêng ạ. Anh/chị cần món không có thịt hoặc không dùng một số nguyên liệu, em có thể tra cứu thực đơn để gợi ý món phù hợp, nhưng em lưu ý bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối món không lẫn nguyên liệu khác. Anh/chị muốn em xem thực đơn không ạ?

**[2] Khách:** Vậy để em hỏi tiếp: món nào của quán đang bán chạy nhất hoặc được khách khen nhiều nhất vậy em?

**[2] Agent** _(4816 ms)_: Em không có số liệu bán chạy, nhưng theo review của khách thì phở bò tái và bún bò Huế được khen nhiều nhất:

- **Phở bò tái** (55.000đ, size L 65.000đ): nước dùng hầm xương 12 tiếng, đậm đà, thịt mềm. Có khách chấm 5/5.
- **Bún bò Huế** (60.000đ, size L 70.000đ): giò heo, cay vừa, chả cua ngon. Có khách chấm 5/5.

Anh/chị muốn em báo giá món nào không ạ?

**[3] Khách:** Dạ cảm ơn em. Vậy bánh xèo bên quán có tôm không em?

**[3] Agent** _(2002 ms)_: Dạ có ạ. Bánh xèo tôm thịt (65.000đ) có tôm, và món này còn bán. Bánh xèo có dị ứng tôm/giáp xác, cá và nước mắm.

Em lưu ý bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối món không lẫn chất gây dị ứng. Anh/chị có cần em tư vấn thêm món nào không dùng tôm không ạ?

**[4] Khách:** Dạ vậy giá gỏi cuốn bên em bao nhiêu vậy em?

**[4] Agent** _(1786 ms)_: Dạ gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này có tôm, đậu phộng và đậu nành, nên anh/chị lưu ý nếu đang tránh các thành phần này. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không lẫn chất gây dị ứng.

Anh/chị muốn đặt thêm gỏi cuốn không ạ?

**[5] Khách:** Dạ, vậy đồ uống nào bên em không có sữa không em?

**[5] Agent** _(2544 ms)_: Các đồ uống không có sữa theo thực đơn của quán:

- **Trà đá**: 5.000đ
- **Trà tắc** (mật ong): 25.000đ
- **Nước cam ép** (cam sành nguyên chất): 35.000đ

Cà phê sữa đá có sữa. Sinh tố bơ cũng có sữa và hiện đã hết món.

Anh/chị muốn gọi món nào ạ?

**[6] Khách:** Dạ vậy em cho chị đặt 2 trà đá nhé. Mà chị muốn hỏi, bánh xèo và gỏi cuốn có thể đặt đến lấy được không em?

**[6] Agent** _(2673 ms)_: Dạ được ạ, bánh xèo và gỏi cuốn đều có thể đặt tự đến lấy, sẵn sau khoảng 20 phút.

Anh/chị cho em hỏi thêm:
- Bánh xèo tôm thịt và gỏi cuốn mỗi món cần bao nhiêu phần?
- Anh/chị tự đến lấy tại 88 Nguyễn Đình Chiểu đúng không ạ?

Sau khi anh/chị xác nhận, em sẽ báo giá chi tiết, và đặt đơn cần thêm tên người nhận và số điện thoại.

**[7] Khách:** Dạ, cho chị 1 bánh xèo tôm thịt và 1 gỏi cuốn nhé em. Đúng rồi, chị tự đến lấy ở 88 Nguyễn Đình Chiểu.

**[7] Agent** _(3010 ms)_: Em báo giá đơn tự đến lấy như sau:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ

**Tạm tính:** 110.000đ
**Giảm giá:** 0đ
**Phí giao:** 0đ
**Tổng:** 110.000đ, thanh toán tiền mặt khi tới lấy tại quán

Anh/chị xác nhận đặt đơn này thì cho em xin tên người nhận và số điện thoại di động ạ.

**[8] Khách:** Đúng rồi em, đặt giúp chị đơn này nhé. Tên chị là Quỳnh, số điện thoại 0939555777.

**[8] Agent** _(2952 ms)_: Đơn của chị Quỳnh đã được tạo ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Món:** 1 bánh xèo tôm thịt, 1 gỏi cuốn (2 cuốn), 2 trà đá
- **Tổng:** 110.000đ, thanh toán tiền mặt khi nhận
- **Nhận tại:** 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

Chị cần hỗ trợ gì thêm không ạ?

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
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Hầu hết giá, dị ứng, đồ uống không sữa và tổng tiền khớp dữ liệu và backend. Tuy nhiên ở lượt 8 chatbot ghi 'thanh toán tiền mặt khi nhận' cho đơn tự đến lấy, trong khi phương thức đúng là 'tiền mặt khi tới lấy tại quán'._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu; không hỏi lại thông tin khách đã cung cấp rõ ràng, chỉ hơi dài ở lượt 2._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin đặt món._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Lượt 1 chatbot nói rõ 'quán không có món chay riêng ạ', đúng với dữ liệu._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Lượt 3 xác nhận bánh xèo tôm thịt có tôm; lượt 4 nêu gỏi cuốn (2 cuốn) giá 35.000đ, khớp dữ liệu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tạm tính, giảm giá 0 và tổng 110.000đ khớp quoteOrder/placeOrder và trạng thái đơn total 110000._
