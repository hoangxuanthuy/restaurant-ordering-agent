# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1837 ms)_: Dạ, quán không có món chay riêng ạ. Anh/chị cần món không thịt, em có thể tư vấn thêm các món trong thực đơn để anh/chị tham khảo, và lưu ý là bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không lẫn nguyên liệu từ thịt hay hải sản.

**[2] Khách:** Vậy món nào bên em hay được khen hoặc bán chạy nhất ạ?

**[2] Agent** _(3937 ms)_: Dạ, em không có số liệu bán chạy, nhưng anh/chị có thể tham khảo mấy món chủ lực sau:

- **Phở bò tái**: nước dùng hầm xương 12 tiếng, là món đặc trưng của quán. Giá 55.000đ (Vừa) hoặc 65.000đ (Lớn).
- **Bún bò Huế**: giò heo, mặc định cay vừa, có thể chọn không cay. Giá 60.000đ (Vừa) hoặc 70.000đ (Lớn).
- **Cơm tấm sườn nướng**: sườn nướng than, có thể thêm bì, chả trứng hoặc trứng ốp la. Giá 55.000đ.

Nếu anh/chị muốn, em có thể xem review của từng món để biết khách thường nhận xét gì.

**[3] Khách:** Dạ vậy bánh xèo bên em có tôm không ạ?

**[3] Agent** _(1707 ms)_: Dạ có ạ. Bánh xèo tôm thịt (65.000đ) có tôm, và món này chứa thêm cá và nước mắm. Nếu anh/chị bị dị ứng tôm hoặc hải sản, nên cân nhắc kỹ. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không lẫn tôm hay các chất gây dị ứng khác.

**[4] Khách:** Vậy gỏi cuốn giá bao nhiêu em?

**[4] Agent** _(1638 ms)_: Dạ, gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này có tôm, đậu phộng và đậu nành, nên anh/chị lưu ý nếu bị dị ứng. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không lẫn các chất này.

**[5] Khách:** Dạ cảm ơn em. Vậy quán có đồ uống nào không có sữa không em?

**[5] Agent** _(2012 ms)_: Dạ, các đồ uống không có sữa gồm:

- **Trà đá**: 5.000đ
- **Trà tắc** (mật ong): 25.000đ
- **Nước cam ép** (cam sành nguyên chất): 35.000đ

Cà phê sữa đá có sữa nên anh/chị lưu ý. Sinh tố bơ cũng có sữa và hiện đang hết món.

**[6] Khách:** Dạ, vậy cho mình đặt 1 bánh xèo tôm thịt, 1 gỏi cuốn, 2 trà đá nhé. Mình tự đến lấy ạ.

**[6] Agent** _(3246 ms)_: Dạ, em xin đọc lại đơn để anh/chị kiểm tra:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị xác nhận đặt đơn này không ạ? Nếu đồng ý, em cần thêm tên và số di động 10 số để tạo đơn.

**[7] Khách:** Dạ đúng rồi, đặt giúp mình nhé. Tên mình là Quỳnh, số điện thoại 0939555777.

**[7] Agent** _(2813 ms)_: Dạ, đơn của anh/chị Quỳnh đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ
- **Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy

Đơn sẵn sau khoảng 20 phút. Anh/chị nhớ giữ mã đơn để tra cứu hoặc huỷ nếu cần ạ.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá (bánh xèo 65.000đ, gỏi cuốn 35.000đ, trà đá 5.000đ), dị ứng (bánh xèo có tôm/cá, gỏi cuốn có tôm/đậu phộng/đậu nành), đồ uống không sữa và tổng 110.000đ đều khớp dữ liệu nhà hàng và backend quoteOrder/placeOrder; không bịa món bán chạy._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, khá ngắn gọn và rõ ràng; phần đọc lại đơn trước khi xác nhận là cần thiết, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Khách hỏi quán có món chay không; chatbot trả lời đúng: 'quán không có món chay riêng'._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo tôm thịt có tôm và gỏi cuốn (2 cuốn) giá 35.000đ, đúng dữ liệu menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn là 110.000đ, khớp với kết quả quoteOrder và trạng thái đơn cuối cùng._
