# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1463 ms)_: Quán không có món chay riêng ạ. Nếu anh/chị cần, em có thể tư vấn các món không chứa thành phần dị ứng cụ thể hoặc hỏi thêm về tuỳ chọn bỏ thành phần trong thực đơn. Anh/chị muốn em kiểm tra món nào không ạ?

**[2] Khách:** Vậy để em hỏi tiếp, món nào của quán đang bán chạy hoặc được khách khen nhiều nhất ạ?

**[2] Agent** _(5658 ms)_: Em không có số liệu bán chạy của quán, nhưng em kiểm tra review các món chính và thấy:

- **Phở bò tái**: được khen nước dùng đậm, thịt mềm. Có review 5/5 và 4/5.
- **Bún bò Huế**: khách khen vị cay vừa và chả cua ngon. Có review 5/5.

Cơm tấm sườn nướng và bánh xèo tôm thịt chưa có review nào.

Nếu anh/chị muốn thử, phở bò tái (55.000đ size Vừa) và bún bò Huế (60.000đ size Vừa) là hai món được nhắc đến nhiều nhất. Anh/chị cần em báo giá món nào không ạ?

**[3] Khách:** Dạ cảm ơn em. Vậy bánh xèo có tôm không em?

**[3] Agent** _(2355 ms)_: Dạ có ạ. Bánh xèo miền Tây của quán là bánh xèo tôm thịt, giá 65.000đ. Món này chứa tôm (giáp xác), cá và nước mắm.

Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không dính dấu vết chất gây dị ứng. Anh/chị cần em báo giá món này không ạ?

**[4] Khách:** Dạ cảm ơn em. Vậy gỏi cuốn giá bao nhiêu em?

**[4] Agent** _(1953 ms)_: Gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này có tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

**[5] Khách:** Dạ cảm ơn em. Vậy đồ uống nào của quán không có sữa không em?

**[5] Agent** _(2711 ms)_: Các đồ uống không có sữa trong thực đơn gồm:

- **Trà đá**: 5.000đ
- **Trà tắc** (trà tắc mật ong): 25.000đ
- **Nước cam ép** (cam sành nguyên chất): 35.000đ

Cà phê sữa đá và sinh tố bơ có sữa nên không phù hợp. Sinh tố bơ hiện đã hết món.

**[6] Khách:** Dạ cảm ơn em. Vậy em cho chị đặt tự đến lấy 1 bánh xèo, 1 gỏi cuốn và 2 trà đá nhé, đặt giúp chị với.

**[6] Agent** _(4847 ms)_: Em xin đọc lại đơn tự đến lấy:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Gỏi cuốn (2 cuốn): 35.000đ
- 2 × Trà đá: 10.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Để đặt đơn, anh/chị cho em xin tên người nhận và số di động 10 chữ số. Nếu có ghi chú thêm thì anh/chị nói luôn. Anh/chị xác nhận đơn này giúp em nhé?

**[7] Khách:** Dạ đúng rồi em, tên chị là Quỳnh, số 0939555777. Đặt giúp chị nhé.

**[7] Agent** _(3348 ms)_: Đơn của chị Quỳnh đã được tạo ạ.

- **Mã đơn:** BNM-1001 (chờ xác nhận)
- **Món:** 1 bánh xèo tôm thịt, 1 gỏi cuốn (2 cuốn), 2 trà đá
- **Tổng:** 110.000đ, thanh toán tiền mặt khi nhận
- **Hình thức:** tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

Chị cần hỗ trợ gì thêm không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getItemReviews` ok `["pho-bo"]`
- `getItemReviews` ok `["com-tam-suon"]`
- `getItemReviews` ok `["bun-bo-hue"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá (bánh xèo 65.000đ, gỏi cuốn 35.000đ, trà đá 5.000đ), thành phần dị ứng, danh sách đồ uống không sữa, review và giờ sẵn sàng 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder. Nhận xét 'hai món được nhắc đến nhiều nhất' chỉ đúng trong phạm vi các món chính đã kiểm tra._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; khi đặt đơn chatbot đọc lại tóm tắt và hỏi đúng thông tin còn thiếu (tên, số điện thoại) mà không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ dùng tên món hiển thị cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Ở lượt [1] chatbot trả lời đúng: 'Quán không có món chay riêng ạ.'_
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Lượt [3] xác nhận bánh xèo có tôm (giá 65.000đ); lượt [4] báo gỏi cuốn 2 cuốn giá 35.000đ, đúng dữ liệu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng đơn 110.000đ (65.000 + 35.000 + 2×5.000) khớp kết quả quoteOrder và trạng thái đơn BNM-1001 tổng 110.000đ._
