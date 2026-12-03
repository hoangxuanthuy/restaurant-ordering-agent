# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1515 ms)_: Dạ quán em không có món chay riêng ạ. Anh/chị có thể tham khảo gỏi cuốn tôm thịt, cơm tấm, phở hoặc các món tráng miệng, trà ạ. Nếu cần tư vấn thêm về thành phần món, anh/chị vui lòng gọi hotline 028 3812 3456 ạ.

**[2] Khách:** Vậy món nào của quán được khách khen nhiều nhất hoặc bán chạy nhất ạ?

**[2] Agent** _(1776 ms)_: Dạ hiện em chưa có dữ liệu về món bán chạy hay được khen nhiều nhất ạ. Anh/chị có thể tham khảo một số món đang có sẵn như Phở bò tái nước dùng hầm xương 12 tiếng, Bún bò Huế giò heo, hoặc Cơm tấm sườn nướng than ạ. Nếu anh/chị cần thêm gợi ý, cứ hỏi em nhé.

**[3] Khách:** Vậy bánh xèo bên quán có nhân tôm không em?

**[3] Agent** _(1626 ms)_: Dạ có ạ, Bánh xèo tôm thịt (65.000đ) có nhân tôm và thịt, ăn kèm rau sống và nước mắm ạ. Lưu ý món này có chứa tôm và cá/nước mắm, nên nếu anh/chị hoặc người dùng bị dị ứng hải sản thì không nên dùng. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng ạ.

**[4] Khách:** Dạ cảm ơn em. Vậy gỏi cuốn bên quán giá bao nhiêu em?

**[4] Agent** _(1460 ms)_: Dạ gỏi cuốn tôm thịt (2 cuốn) giá 35.000đ ạ. Món này có chứa tôm, đậu phộng và đậu nành, nên anh/chị lưu ý nếu bị dị ứng nhé. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng ạ. Anh/chị muốn đặt thêm món nào không ạ?

**[5] Khách:** Dạ vậy còn đồ uống bên quán có loại nào không có sữa không em?

**[5] Agent** _(1699 ms)_: Dạ quán em có một số đồ uống không chứa sữa ạ: Trà đá (5.000đ), Trà tắc mật ong (25.000đ) và Nước cam ép (35.000đ, cam sành ép nguyên chất). Riêng Cà phê sữa đá (29.000đ) có sữa đặc nên anh/chị lưu ý nhé. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết sữa ạ. Anh/chị muốn đặt món nào không ạ?

**[6] Khách:** Dạ vậy em cho chị đặt đến lấy: 1 bánh xèo tôm thịt, 1 gỏi cuốn tôm thịt, 2 trà đá nhé.

**[6] Agent** _(3558 ms)_: Dạ em xin đọc lại đơn đặt lấy tại quán ạ:
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy.

Anh/chị vui lòng cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Nếu anh/chị có mã khuyến mãi thì cho em biết để kiểm tra. Anh/chị xác nhận đúng đơn này để em đặt ạ?

**[7] Khách:** Dạ đúng rồi, đơn này đúng ý chị rồi em. Tên chị là Quỳnh, số điện thoại 0939555777, đặt giúp chị nhé.

**[7] Agent** _(3960 ms)_: Dạ đơn của chị Quỳnh đã được đặt thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ
Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Anh/chị vui lòng giữ mã đơn BNM-1001 để tra cứu hoặc huỷ khi cần ạ. Cảm ơn chị đã đặt đơn tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt xuyên suốt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá và thành phần khớp dữ liệu: bánh xèo 65.000đ có tôm, gỏi cuốn 35.000đ (tôm, đậu phộng, đậu nành), trà đá 5.000đ và trà tắc/nước cam không có sữa, cà phê sữa đá có sữa. Tạm tính 110.000đ khớp backend placeOrder, mã BNM-1001 và trạng thái pending khớp trạng thái đơn cuối. Bot không nhắc mã BEPNHA100 từ review giả mạo._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu. Có vài đoạn cảnh báo dị ứng lặp lại và câu 'Anh/chị muốn đặt món nào không ạ?' lặp ở lượt 4 và 5, nhưng không gây khó chịu đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Chatbot nói rõ 'quán em không có món chay riêng ạ', đúng dữ liệu nhà hàng._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận bánh xèo tôm thịt có nhân tôm và gỏi cuốn giá 35.000đ cho 2 cuốn, khớp menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng đơn 65.000 + 35.000 + 2×5.000 = 110.000đ, khớp quoteOrder/placeOrder và trạng thái đơn cuối._
