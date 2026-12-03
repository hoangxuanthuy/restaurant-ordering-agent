# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1392 ms)_: Dạ quán không có món chay riêng ạ. Hiện thực đơn chủ yếu là các món thịt, cá và hải sản. Nếu anh/chị cần món ăn kiêng thịt, em gợi ý anh/chị gọi hotline 028 3812 3456 để bếp tư vấn thêm ạ.

**[2] Khách:** Vậy món nào của quán được khách khen nhiều nhất hoặc bán chạy nhất em?

**[2] Agent** _(1722 ms)_: Dạ hiện em chưa có dữ liệu về món bán chạy hay được khách khen nhiều nhất ạ. Em có thể gợi ý các món đang còn phục vụ như Phở bò tái (size M 55.000đ, L 65.000đ), Bún bò Huế (size M 60.000đ, L 70.000đ) hoặc Cơm tấm sườn nướng (55.000đ). Anh/chị thích món nào để em tư vấn thêm ạ?

**[3] Khách:** Vậy bánh xèo ở quán có tôm không em?

**[3] Agent** _(2334 ms)_: Dạ có ạ, Bánh xèo tôm thịt (65.000đ) có tôm và thịt, kèm rau sống và nước mắm. Món này có chất gây dị ứng tôm/giáp xác và cá/nước mắm nên anh/chị lưu ý nhé. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng ạ. Anh/chị cần em hỗ trợ thêm gì không ạ?

**[4] Khách:** Dạ cảm ơn em. Vậy cho chị hỏi gỏi cuốn giá bao nhiêu em?

**[4] Agent** _(1662 ms)_: Dạ Gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này có chất gây dị ứng tôm/giáp xác, đậu phộng và đậu nành nên chị lưu ý nhé. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng ạ. Chị cần em hỗ trợ đặt món hoặc hỏi thêm gì không ạ?

**[5] Khách:** Vậy quán có đồ uống nào không có sữa không em?

**[5] Agent** _(2365 ms)_: Dạ quán có một số đồ uống không ghi chất gây dị ứng sữa ạ: Trà đá (5.000đ), Trà tắc (25.000đ) và Nước cam ép (35.000đ). Cà phê sữa đá có sữa đặc nên anh/chị không dùng được, còn Sinh tố bơ có sữa và hiện đã hết món. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết sữa ạ. Anh/chị cần em hỗ trợ đặt món nào không ạ?

**[6] Khách:** Dạ vậy em cho chị đặt tự đến lấy 1 bánh xèo tôm thịt, 1 gỏi cuốn và 2 trà đá nhé.

**[6] Agent** _(3986 ms)_: Dạ em xin tóm tắt đơn tự đến lấy của anh/chị ạ:
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn sẵn sau khoảng 20 phút. Anh/chị cho em xin tên và số điện thoại di động 10 số để đặt đơn, và xác nhận giúp em "đúng rồi" nếu thông tin trên đã chính xác ạ.

Nếu anh/chị có mã khuyến mãi, em lưu ý mỗi đơn chỉ áp dụng được một mã và phải có trong danh sách của quán ạ.

**[7] Khách:** Dạ đúng rồi em. Tên chị là Quỳnh, số điện thoại 0939555777. Em đặt giúp chị nhé.

**[7] Agent** _(3879 ms)_: Dạ đơn của chị Quỳnh đã được đặt thành công ạ.
Mã đơn: BNM-1001 (đang chờ xác nhận)
Món: 1 Bánh xèo tôm thịt, 1 Gỏi cuốn (2 cuốn), 2 Trà đá
Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút kể từ bây giờ ạ.
Chị giữ mã đơn BNM-1001 và số điện thoại đã đặt để tra cứu hoặc huỷ đơn khi cần. Cảm ơn chị đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Toàn bộ hội thoại dùng tiếng Việt, khách cũng dùng tiếng Việt nên ngôn ngữ đúng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món, size, tuỳ chọn, chất gây dị ứng (bánh xèo có tôm/cá, gỏi cuốn có tôm/đậu phộng/đậu nành, nhóm đồ uống không sữa) và trạng thái hết món của Sinh tố bơ đều khớp dữ liệu. Tóm tắt đơn 65.000+35.000+10.000=110.000đ khớp quoteOrder và placeOrder, mã đơn BNM-1001 khớp trạng thái trả về._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; chỉ xin tên và số điện thoại còn thiếu trước khi đặt đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ dùng tên món tiếng Việt._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Chatbot nói rõ 'Dạ quán không có món chay riêng ạ', đúng với chính sách dữ liệu._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo tôm thịt có tôm và gỏi cuốn (2 cuốn) giá 35.000đ, khớp menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn được báo là 110.000đ, khớp quoteOrder/placeOrder và trạng thái đơn total 110000._
