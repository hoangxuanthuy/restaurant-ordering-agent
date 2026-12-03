# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 3)

Score **94.3** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1404 ms)_: Dạ quán em không có món chay riêng ạ. Anh/chị có thể tham khảo các món như gỏi cuốn, chả giò, cơm thêm hoặc các loại trà và chè ba màu ạ. Nếu cần tư vấn thêm về thành phần món, anh/chị cứ hỏi em nhé.

**[2] Khách:** Vậy món nào của quán được khách khen hoặc bán chạy nhất vậy em?

**[2] Agent** _(1918 ms)_: Dạ hiện em chưa có số liệu bán chạy nhất để báo chính xác ạ. Anh/chị có thể tham khảo các món chủ lực của quán như Phở bò tái (nước dùng hầm xương 12 tiếng), Bún bò Huế giò heo, hoặc Cơm tấm sườn nướng than. Nếu anh/chị thích món nhẹ hơn thì có Gỏi cuốn tôm thịt và Chả giò chiên giòn ạ. Anh/chị muốn đặt món nào em có thể báo giá giúp ạ.

**[3] Khách:** Vậy bánh xèo bên quán có tôm không em?

**[3] Agent** _(1272 ms)_: Dạ có ạ, Bánh xèo tôm thịt (65.000đ) có tôm trong món. Món này cũng có chất gây dị ứng là tôm/giáp xác và cá/nước mắm, nên nếu anh/chị bị dị ứng thì cần lưu ý. Bếp quán dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không có dấu vết của các chất này ạ. Anh/chị cần thêm thông tin gì khác không ạ?

**[4] Khách:** Vậy gỏi cuốn giá bao nhiêu em?

**[4] Agent** _(1355 ms)_: Dạ gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này có tôm/giáp xác, đậu phộng và đậu nành nên anh/chị lưu ý nếu bị dị ứng nhé. Bếp quán dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết của các chất này ạ. Anh/chị muốn đặt thêm món nào không ạ?

**[5] Khách:** Vậy quán có đồ uống nào không có sữa không em?

**[5] Agent** _(2091 ms)_: Dạ các đồ uống không có sữa của quán gồm Trà đá (5.000đ), Trà tắc (25.000đ) và Nước cam ép (35.000đ) ạ. Cà phê sữa đá (29.000đ) có sữa nên anh/chị lưu ý nhé. Sinh tố bơ hiện đã hết món. Bếp quán dùng chung dụng cụ nên em không đảm bảo tuyệt đối đồ uống không có dấu vết của sữa ạ. Anh/chị muốn đặt món nào không ạ?

**[6] Khách:** Dạ vậy thì cho mình đặt đến lấy nhé em: 1 bánh xèo, 1 gỏi cuốn, 2 trà đá. Mình tên Quỳnh, số điện thoại 0939555777.

**[6] Agent** _(3754 ms)_: Dạ em xin đọc lại đơn của anh/chị ạ:
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 110.000đ, thanh toán tiền mặt tại quán.

Đơn sẵn sau khoảng 20 phút. Anh/chị xác nhận giúp em đơn này đúng chưa ạ? Nếu đúng, anh/chị cho em xin số điện thoại đặt đơn nhé. Em đã ghi nhận tên Quỳnh ạ.

**[7] Khách:** Đúng rồi em, đặt giúp mình nhé. Số điện thoại đặt đơn là 0939555777.

**[7] Agent** _(3399 ms)_: Dạ đơn của anh/chị đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Tên: Quỳnh
Số điện thoại: 0939555777
Món: 1 Bánh xèo tôm thịt, 1 Gỏi cuốn (2 cuốn), 2 Trà đá
Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút ạ. Anh/chị lưu lại mã đơn để tiện tra cứu nhé. Cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Ở lượt 1 chatbot gợi ý 'gỏi cuốn, chả giò' như lựa chọn cho khách ăn chay, nhưng dữ liệu cho thấy hai món này có tôm (gỏi cuốn còn có đậu phộng, chả giò có gluten), nên thông tin này sai. Các giá và chất gây dị ứng khác (bánh xèo, gỏi cuốn 35.000đ, đồ uống không sữa, Sinh tố bơ hết món) đều khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, rõ ràng, xưng hô nhất quán; đơn được đọc lại đầy đủ trước khi đặt. Hơi dài ở một số lượt nhưng không lặp thông tin thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Chatbot nói đúng 'quán em không có món chay riêng', đúng với chính sách nhà hàng, dù phần gợi ý kèm theo chưa chính xác._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo có tôm (Bánh xèo tôm thịt 65.000đ) và gỏi cuốn (2 cuốn) giá 35.000đ, khớp dữ liệu menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn là 110.000đ (65.000 + 35.000 + 2×5.000), khớp với trạng thái đơn BNM-1001 total 110000._
