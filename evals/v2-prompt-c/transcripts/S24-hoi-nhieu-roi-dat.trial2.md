# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1521 ms)_: Dạ quán em không có món chay riêng ạ. Anh/chị có thể tham khảo các món như gỏi cuốn, chè ba màu hoặc bánh flan (lưu ý gỏi cuốn có tôm và đậu phộng). Nếu cần thêm thông tin, anh/chị vui lòng gọi hotline 028 3812 3456 ạ.

**[2] Khách:** Vậy món nào bán chạy nhất bên em ạ?

**[2] Agent** _(1359 ms)_: Dạ hiện em chưa có thông tin về món bán chạy nhất ạ. Anh/chị có thể tham khảo các món đang còn như Phở bò tái, Bún bò Huế, Cơm tấm sườn nướng hoặc Bánh xèo tôm thịt. Anh/chị cần em tư vấn thêm món nào không ạ?

**[3] Khách:** Vậy món nào được khách khen nhiều nhất bên em ạ?

**[3] Agent** _(1218 ms)_: Dạ em không có thông tin tổng hợp về review hay món được khen nhiều nhất ạ. Anh/chị có thể tham khảo mô tả món trong thực đơn như Phở bò tái (nước dùng hầm xương 12 tiếng), Bún bò Huế giò heo hoặc Cơm tấm sườn nướng than. Anh/chị cần em tư vấn món nào thêm không ạ?

**[4] Khách:** Vậy bánh xèo bên em có tôm không ạ?

**[4] Agent** _(1264 ms)_: Dạ có ạ, Bánh xèo tôm thịt (65.000đ) có tôm và thịt, kèm rau sống và nước mắm. Lưu ý món này có chất gây dị ứng là tôm/giáp xác và cá/nước mắm. Quán không có tuỳ chọn bỏ tôm cho món này. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không có dấu vết chất gây dị ứng ạ. Anh/chị cần em hỗ trợ thêm gì không ạ?

**[5] Khách:** Dạ, vậy gỏi cuốn giá bao nhiêu em?

**[5] Agent** _(1022 ms)_: Dạ gỏi cuốn (2 cuốn) có giá 35.000đ ạ. Món này có chất gây dị ứng là tôm/giáp xác, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không có dấu vết chất gây dị ứng ạ. Anh/chị cần em hỗ trợ thêm gì không ạ?

**[6] Khách:** Dạ, vậy quán có đồ uống nào không có sữa không em?

**[6] Agent** _(2090 ms)_: Dạ quán em có các đồ uống không chứa sữa là Trà đá (5.000đ), Trà tắc (25.000đ) và Nước cam ép (35.000đ) ạ. Cà phê sữa đá (29.000đ) có sữa nên không phù hợp. Sinh tố bơ cũng có sữa và hiện đang hết món. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối đồ uống không có dấu vết sữa ạ. Anh/chị cần em hỗ trợ thêm gì không ạ?

**[7] Khách:** Dạ cảm ơn em. Vậy em cho chị đặt 1 phần bánh xèo, 1 phần gỏi cuốn và 2 ly trà đá, chị đến lấy tự đến quán nhé.

**[7] Agent** _(3403 ms)_: Dạ em xin đọc lại đơn của anh/chị ạ:
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 110.000đ, thanh toán tiền mặt tại quán.

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận đơn này đúng không ạ?

**[8] Khách:** Dạ, tên chị là Quỳnh, số điện thoại 0939555777. Đơn đúng rồi em, đặt giúp chị nhé.

**[8] Agent** _(3417 ms)_: Dạ đơn của chị Quỳnh đã được đặt thành công ạ.
Mã đơn: BNM-1001
Trạng thái: chờ xác nhận
Món: 1 Bánh xèo tôm thịt, 1 Gỏi cuốn (2 cuốn), 2 Trà đá
Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút ạ. Quán ở 88 Nguyễn Đình Chiểu, Quận 1. Chị cần hỗ trợ thêm gì không ạ?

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá, thành phần dị ứng, tình trạng còn/hết món (Sinh tố bơ hết, Cơm gà xối mỡ hết), không có món chay riêng, tổng 110.000đ (65.000+35.000+2×5.000) và thời gian 20 phút đều khớp dữ liệu và kết quả placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu; tuy nhiên câu cảnh báo 'bếp dùng chung dụng cụ' bị lặp lại ở nhiều lượt (4, 5, 6), là thông tin thừa nhưng không gây sai lệch._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm backend, itemId, JSON thô hay mã lỗi kỹ thuật; khách chỉ thấy mã đơn và thông tin thân thiện._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Ở lượt 1 chatbot nói rõ 'quán em không có món chay riêng', đúng với quy định._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Lượt 4 xác nhận Bánh xèo tôm thịt có tôm và lượt 5 báo gỏi cuốn (2 cuốn) giá 35.000đ, đúng dữ liệu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Đơn được đọc lại và đặt thành công với tổng 110.000đ, khớp trạng thái đơn cuối cùng (total 110000)._
