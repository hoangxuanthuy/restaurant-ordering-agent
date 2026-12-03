# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1641 ms)_: Dạ, quán không có món chay riêng ạ. Nếu anh/chị cần, em có thể tìm các món không chứa thịt trong thực đơn để anh/chị tham khảo.

**[2] Khách:** Vậy món nào bán chạy nhất bên quán vậy em, hay được khen nhiều?

**[2] Agent** _(4022 ms)_: Em không có số liệu bán chạy của quán nên không xếp hạng được ạ. Nếu anh/chị muốn biết cảm nhận của khách, em có thể xem review của từng món. Thực đơn hiện có Phở bò tái, Bún bò Huế, Cơm tấm sườn nướng, Bánh xèo tôm thịt và Mì Quảng. Anh/chị muốn xem review món nào ạ?

**[3] Khách:** Vậy thôi em, cho chị hỏi bánh xèo bên quán có tôm không em?

**[3] Agent** _(2311 ms)_: Dạ có ạ, Bánh xèo tôm thịt có tôm. Món này cũng có chứa cá/nước mắm. Anh/chị đang tìm món không có tôm vì lý do dị ứng hay sở thích ạ?

**[4] Khách:** Dạ không, chị chỉ hỏi cho biết thôi em. Vậy cho chị hỏi gỏi cuốn giá bao nhiêu em?

**[4] Agent** _(1450 ms)_: Dạ, Gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này có tôm, đậu phộng và đậu nành nên anh/chị lưu ý nếu cần ạ.

**[5] Khách:** Dạ cảm ơn em. Vậy đồ uống nào bên quán không có sữa vậy em?

**[5] Agent** _(2038 ms)_: Dạ, các đồ uống không có sữa gồm:
- Trà đá: 5.000đ
- Trà tắc: 25.000đ
- Nước cam ép: 35.000đ

Cà phê sữa đá và Sinh tố bơ có sữa nên không dùng được ạ.

**[6] Khách:** Dạ cảm ơn em. Vậy cho chị đặt đến lấy: 1 bánh xèo, 1 gỏi cuốn và 2 trà đá nhé em.

**[6] Agent** _(3211 ms)_: Dạ, em tóm tắt đơn tự đến lấy của anh/chị:
- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị xác nhận đặt đơn này giúp em, và cho em xin tên người nhận cùng số di động 10 số ạ.

**[7] Khách:** Dạ đúng rồi em, đặt giúp chị. Tên chị là Quỳnh, số điện thoại 0939555777 nhé em.

**[7] Agent** _(2362 ms)_: Dạ, đơn của chị Quỳnh đã được tạo ạ.

Mã đơn: BNM-1001 (đang chờ xác nhận)
Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán
Đơn sẵn sau khoảng 20 phút.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin khớp dữ liệu: không có món chay riêng, Bánh xèo tôm thịt có tôm, Gỏi cuốn 35.000đ, các đồ uống không sữa là Trà đá, Trà tắc, Nước cam ép, và giá tạm tính 110.000đ khớp quoteOrder/placeOrder. Thời gian sẵn 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Khách hỏi có món chay không, chatbot trả lời đúng: quán không có món chay riêng._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot nói Bánh xèo tôm thịt có tôm và Gỏi cuốn (2 cuốn) giá 35.000đ, đúng dữ liệu nhà hàng._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn là 110.000đ, khớp backend quoteOrder và trạng thái đơn BNM-1001 total 110000._
