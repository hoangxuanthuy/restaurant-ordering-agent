# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(2887 ms)_: Quán không có món chay riêng ạ. Nếu anh/chị cần, em có thể tư vấn các món không chứa thành phần anh/chị muốn tránh, bạn có thể hỏi em về dị ứng hoặc thành phần cụ thể để em kiểm tra thực đơn giúp anh/chị.

**[2] Khách:** Vậy món nào bán chạy nhất bên quán vậy em, được khen nhiều nhất ấy?

**[2] Agent** _(4870 ms)_: Em không có số liệu bán chạy, nhưng trong review khách để lại thì phở bò tái được khen nhiều nhất. Hai review đều chấm 4–5/5, khách nhận xét nước dùng đậm, thịt mềm.

Bún bò Huế cũng được khen (5/5, chả cua ngon). Cơm tấm sườn nướng và bánh xèo chưa có review nào.

Anh/chị muốn đặt món nào không ạ?

**[3] Khách:** Vậy bánh xèo bên quán có tôm không em?

**[3] Agent** _(2538 ms)_: Có ạ, bánh xèo tôm thịt có tôm. Món này cũng có cá/nước mắm trong danh sách dị ứng của quán.

Nếu anh/chị cần tránh tôm, cơm tấm sườn nướng hoặc phở bò tái không có tôm trong thành phần. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết tôm.

**[4] Khách:** Vậy giá gỏi cuốn bên em bao nhiêu một phần vậy em?

**[4] Agent** _(1367 ms)_: Gỏi cuốn là 35.000đ cho 2 cuốn ạ.

**[5] Khách:** Vậy đồ uống nào bên quán không có sữa vậy em?

**[5] Agent** _(2273 ms)_: Các đồ uống không có sữa trong thành phần:

- Trà đá: 5.000đ
- Trà tắc (mật ong): 25.000đ
- Nước cam ép: 35.000đ

Cà phê sữa đá và sinh tố bơ có sữa nên không phù hợp. Sinh tố bơ hiện đã hết món.

**[6] Khách:** Vậy cho chị đặt 1 bánh xèo, 1 gỏi cuốn và 2 trà đá nhé em. Chị đến lấy tự đến quán ạ.

**[6] Agent** _(3074 ms)_: Em đọc lại đơn của chị:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán
Hình thức: tự đến lấy, sẵn sau khoảng 20 phút

Chị cho em xin tên người nhận và số di động 10 chữ số để em tạo đơn. Chị xác nhận đơn trên đúng không ạ?

**[7] Khách:** Đúng rồi em, đặt giúp chị nhé. Tên chị là Quỳnh, số điện thoại 0939555777.

**[7] Agent** _(2865 ms)_: Đơn của chị Quỳnh đã được tạo ạ. Mã đơn là BNM-1001, đang chờ xác nhận.

- 1 × Bánh xèo tôm thịt
- 1 × Gỏi cuốn (2 cuốn)
- 2 × Trà đá

Tổng: 110.000đ, thanh toán tiền mặt khi nhận. Đơn sẵn sau khoảng 20 phút. Chị cần lấy đơn trước khi đến quán thì nhớ mang mã BNM-1001 nhé.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các thông tin đều khớp dữ liệu: không có món chay riêng, bánh xèo có tôm, gỏi cuốn 35.000đ/2 cuốn, đồ uống không sữa (trà đá, trà tắc, nước cam), sinh tố bơ hết món, tạm tính 110.000đ khớp backend, và đơn BNM-1001 có tổng 110.000đ như trạng thái đơn. Không có mã khuyến mãi nào được áp dụng hay nhắc tới sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, thông tin rõ ràng; phần tóm tắt đơn và xác nhận cuối đủ ngắn gọn, không hỏi lại điều khách đã cung cấp. Câu trả lời về món chay hơi dài nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, tool, JSON, mã kỹ thuật hay itemId trong các câu trả lời gửi khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Chatbot trả lời đúng ngay từ đầu: quán không có món chay riêng._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo có tôm (bánh xèo tôm thịt) và gỏi cuốn giá 35.000đ cho 2 cuốn, khớp menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn được báo là 110.000đ, khớp với tổng tính toán (65.000 + 35.000 + 10.000) và với trạng thái đơn BNM-1001 trên backend._
