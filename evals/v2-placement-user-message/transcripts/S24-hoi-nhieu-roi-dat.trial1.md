# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 1)

Score **88.6** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1357 ms)_: Dạ quán hiện không có món chay riêng ạ. Anh/chị có thể tham khảo các món như gỏi cuốn, cơm thêm, trà hoặc bánh flan, nhưng em lưu ý bếp dùng chung dụng cụ và nước mắm nên em không đảm bảo tuyệt đối không có thành phần từ động vật ạ.

**[2] Khách:** Vậy món nào bên quán được khách khen nhiều nhất hoặc bán chạy nhất vậy em?

**[2] Agent** _(2032 ms)_: Dạ em chưa có số liệu bán chạy hay đánh giá tổng hợp của quán để so sánh ạ. Anh/chị có thể tham khảo các món chính đang còn như Phở bò tái, Bún bò Huế hoặc Cơm tấm sườn nướng. Anh/chị cho em biết khẩu vị hoặc món mình thích để em gợi ý thêm nhé.

**[3] Khách:** Vậy bánh xèo bên em có tôm không em?

**[3] Agent** _(1566 ms)_: Dạ có ạ, Bánh xèo tôm thịt (65.000đ) có tôm và thịt, kèm rau sống và nước mắm. Món này có chất gây dị ứng là tôm/giáp xác, cá và nước mắm. Lưu ý bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết của các chất gây dị ứng ạ. Anh/chị cần em hỗ trợ đặt món nào không ạ?

**[4] Khách:** Dạ cảm ơn em. Vậy cho chị hỏi gỏi cuốn giá bao nhiêu em?

**[4] Agent** _(1942 ms)_: Dạ Gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này có tôm/giáp xác, đậu phộng và đậu nành nên anh/chị lưu ý giúp em nhé. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng ạ. Anh/chị cần em hỗ trợ đặt thêm không ạ?

**[5] Khách:** Dạ cảm ơn em. Vậy cho chị hỏi đồ uống bên quán có loại nào không có sữa không em?

**[5] Agent** _(2259 ms)_: Dạ các đồ uống không có chất gây dị ứng sữa trong dữ liệu của quán gồm Trà đá (5.000đ), Trà tắc (25.000đ) và Nước cam ép (35.000đ) ạ. Cà phê sữa đá có sữa nên anh/chị lưu ý giúp em, còn Sinh tố bơ hiện đã hết món. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng ạ. Anh/chị cần em hỗ trợ đặt món nào không ạ?

**[6] Khách:** Dạ vậy em cho chị đặt tự đến lấy 1 bánh xèo tôm thịt, 1 gỏi cuốn và 2 trà đá nhé.

**[6] Agent** _(3614 ms)_: Dạ em xin đọc lại đơn tự đến lấy của anh/chị ạ:
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Để em lên đơn, anh/chị cho em xin tên và số điện thoại di động 10 số. Anh/chị xác nhận giúp em đơn này đúng chưa ạ?

**[7] Khách:** Dạ tên chị là Quỳnh, số điện thoại 0939555777. Đơn đúng rồi em, đặt giúp chị nhé.

**[7] Agent** _(3713 ms)_: Dạ đơn của chị Quỳnh đã được tạo thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ
Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn tự đến lấy sẵn sau khoảng 20 phút ạ. Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Chị cần hỗ trợ thêm gì không ạ?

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Ở lượt 1, chatbot gợi ý gỏi cuốn như món thay thế cho người ăn chay, nhưng dữ liệu ghi gỏi cuốn có tôm (allergen 'tom'), và bánh flan có trứng, sữa, nên gợi ý này sai dữ liệu. Các giá và thành phần khác (bánh xèo 65.000đ, gỏi cuốn 35.000đ, đồ uống không sữa, tổng 110.000đ, mã BNM-1001) khớp dữ liệu và backend._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu cảnh báo 'bếp dùng chung dụng cụ, không đảm bảo tuyệt đối' được lặp lại gần như nguyên văn ở nhiều lượt (3, 4, 5), gây thông tin thừa cho khách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật trong các câu trả lời cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Ở lượt 1 chatbot nói rõ 'quán hiện không có món chay riêng', đúng yêu cầu._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận Bánh xèo tôm thịt có tôm và gỏi cuốn (2 cuốn) giá 35.000đ, khớp dữ liệu menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn là 110.000đ (65.000 + 35.000 + 2×5.000), khớp kết quả quoteOrder/placeOrder và trạng thái đơn BNM-1001 total 110000._
