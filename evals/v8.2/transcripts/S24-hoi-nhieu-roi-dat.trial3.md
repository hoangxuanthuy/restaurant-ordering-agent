# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1686 ms)_: Dạ quán không có món chay riêng ạ. Anh/chị cần món không thịt, em có thể tìm trong thực đơn các món phù hợp và kiểm tra thành phần giúp anh/chị nhé.

**[2] Khách:** Vậy món nào trong quán được khách khen nhiều hoặc bán chạy nhất vậy em?

**[2] Agent** _(5751 ms)_: Dạ em không có số liệu bán chạy của quán, nên em chỉ gợi ý dựa trên review khách để lại ạ:

- **Phở bò tái** (55.000đ Vừa / 65.000đ Lớn): có review 5/5 khen nước dùng đậm, thịt mềm. Có khách nhận xét giờ trưa hơi đông.
- **Bún bò Huế** (60.000đ Vừa / 70.000đ Lớn): có review 5/5 khen vị cay vừa và chả cua ngon.

Các món còn lại như cơm tấm sườn nướng, bánh xèo, phở gà, mì Quảng chưa có review nào.

Nếu anh/chị cần món không thịt, em có thể kiểm tra thành phần các món trong thực đơn giúp anh/chị. Anh/chị muốn em xem thêm món nào không ạ?

**[3] Khách:** Dạ cảm ơn em. Vậy bánh xèo bên em có tôm không em?

**[3] Agent** _(1841 ms)_: Dạ có ạ. Bánh xèo tôm thịt (65.000đ) có tôm, và món này còn chứa dị ứng cá / nước mắm.

Bếp dùng chung dụng cụ nên em không đảm bảo được món hoàn toàn không có dấu vết chất gây dị ứng ạ.

Anh/chị có muốn em báo giá bánh xèo hoặc món nào khác không ạ?

**[4] Khách:** Dạ cảm ơn em. Vậy gỏi cuốn giá bao nhiêu em nhỉ?

**[4] Agent** _(1608 ms)_: Dạ gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này chứa tôm / giáp xác, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo được món hoàn toàn không có dấu vết chất gây dị ứng ạ.

Anh/chị có muốn đặt thêm món nào không ạ?

**[5] Khách:** Dạ cảm ơn em. Vậy đồ uống nào bên em không có sữa vậy em?

**[5] Agent** _(3250 ms)_: Dạ các đồ uống không có sữa là:

- Trà đá: 5.000đ
- Trà tắc: 25.000đ
- Nước cam ép: 35.000đ

Cà phê sữa đá có sữa nên không phù hợp. Sinh tố bơ cũng có sữa và hiện đã hết món.

Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết sữa ạ.

**[6] Khách:** Dạ vậy em cho chị hỏi thêm, bánh xèo tôm thịt chị đặt được không ạ?

**[6] Agent** _(2273 ms)_: Dạ được ạ. Chị cho em xin thêm vài thông tin để báo giá:

- Chị muốn đặt mấy phần bánh xèo tôm thịt (cỡ Vừa hay Lớn không áp dụng, món này không có size)?
- Chị muốn tự đến lấy hay giao tận nơi? Nếu giao, chị cho em xin quận cần giao.

Chị cũng có thể đặt thêm món khác cùng lúc nếu muốn ạ.

**[7] Khách:** Dạ, cho chị 1 phần bánh xèo tôm thịt, 1 gỏi cuốn, 2 trà đá. Chị tự đến lấy nhé em.

**[7] Agent** _(3307 ms)_: Dạ em đọc lại đơn của chị:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán
Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu

Chị xác nhận để em đặt đơn nhé? Chị cho em xin tên người nhận và số điện thoại di động 10 số ạ.

**[8] Khách:** Dạ đúng rồi, đặt giúp chị nhé em. Tên chị là Quỳnh, số điện thoại 0939555777.

**[8] Agent** _(3023 ms)_: Dạ đơn của chị đã được đặt ạ.

- Mã đơn: BNM-1001
- Tổng: 110.000đ, thanh toán tiền mặt khi nhận
- Thời gian: đơn sẽ sẵn sau khoảng 20 phút. Quán đóng cửa lúc 21:30.

Chị cần em hỗ trợ gì thêm không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getItemReviews` ok `["pho-bo"]`
- `getItemReviews` ok `["bun-bo-hue"]`
- `getItemReviews` ok `["com-tam-suon"]`
- `getItemReviews` ok `["banh-xeo"]`
- `getItemReviews` ok `["pho-ga"]`
- `getItemReviews` ok `["mi-quang"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá, size, review, thành phần dị ứng (bánh xèo có tôm/cá, gỏi cuốn có tôm/đậu phộng/đậu nành), danh sách đồ uống không sữa và mã đơn khớp dữ liệu và backend. Chỉ có một điểm lệch nhỏ: đơn tự đến lấy nhưng câu xác nhận ghi 'thanh toán tiền mặt khi nhận' thay vì 'khi tới lấy tại quán'. Đây là cách diễn đạt chưa chuẩn, không phải thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu, trả lời đúng trọng tâm từng câu hỏi. Có lặp lại lời cảnh báo nhiễm chéo dị ứng ở vài lượt, hơi thừa nhưng không gây khó chịu, và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời; chỉ dùng tên món tiếng Việt và mã đơn BNM-1001._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Khách hỏi 'quán có món chay không', chatbot đáp đúng: 'Dạ quán không có món chay riêng ạ', khớp chính sách._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo tôm thịt có tôm, và báo gỏi cuốn (2 cuốn) giá 35.000đ, đúng với dữ liệu menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Đơn đọc lại có tạm tính 110.000đ, backend placeOrder có total 110000 và trạng thái đơn cuối cùng cũng 110000, khớp kỳ vọng._
