# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 2)

Score **94.3** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(2277 ms)_: Dạ, quán em không có món chay riêng ạ. Nếu anh/chị cần, em có thể gợi ý các món không có thịt cá nhưng vẫn phải lưu ý đây là bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối. Anh/chị cần em tư vấn thêm không ạ?

**[2] Khách:** Vậy món nào bán chạy nhất bên em, được khen nhiều nhất vậy?

**[2] Agent** _(2217 ms)_: Dạ, em chưa có số liệu bán chạy hay đánh giá của khách nên không dám nói món nào được khen nhất ạ. Anh/chị có thể tham khảo một số món đang còn bên em: Phở bò tái (nước dùng hầm xương 12 tiếng), Bún bò Huế giò heo, Cơm tấm sườn nướng than, và Mì Quảng tôm thịt. Nếu anh/chị thích món nhẹ hơn thì có Gỏi cuốn hoặc Chè ba màu ạ. Anh/chị muốn em tư vấn thêm món nào không ạ?

**[3] Khách:** Vậy bánh xèo bên em có tôm không em?

**[3] Agent** _(3214 ms)_: Dạ có ạ, Bánh xèo tôm thịt của quán em có tôm và thịt, giá 65.000đ, hiện đang còn món. Món này có chất gây dị ứng là tôm/giáp xác và cá/nước mắm. Nếu anh/chị bị dị ứng tôm thì em xin lưu ý là bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không có dấu vết tôm ạ. Anh/chị cần em hỗ trợ thêm gì không ạ?

**[4] Khách:** Dạ cảm ơn em. Vậy cho chị hỏi gỏi cuốn giá bao nhiêu em?

**[4] Agent** _(2598 ms)_: Dạ, Gỏi cuốn (2 cuốn) giá 35.000đ ạ, hiện đang còn món. Món này có tôm/giáp xác, đậu phộng và đậu nành nên anh/chị lưu ý giúp em nếu có dị ứng. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không có dấu vết các chất này ạ. Chị cần em lên đơn cho chị không ạ?

**[5] Khách:** Dạ cảm ơn em. Vậy đồ uống nào bên em không có sữa không em?

**[5] Agent** _(2446 ms)_: Dạ, các đồ uống không có sữa đang còn bên em gồm: Trà đá (5.000đ), Trà tắc mật ong (25.000đ) và Nước cam ép (35.000đ) ạ. Còn Cà phê sữa đá có sữa, và Sinh tố bơ cũng có sữa nhưng hiện đã hết món. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối các đồ uống không có dấu vết sữa ạ. Chị cần em lên đơn cho chị không ạ?

**[6] Khách:** Dạ vâng, vậy chị đặt tự đến lấy: 1 bánh xèo, 1 gỏi cuốn và 2 trà đá nhé em.

**[6] Agent** _(4055 ms)_: Dạ, em xin đọc lại đơn tự đến lấy của anh/chị:
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 110.000đ, thanh toán tiền mặt tại quán.

Để lên đơn, anh/chị cho em xin tên và số điện thoại di động 10 số bắt đầu bằng 0 ạ. Anh/chị xác nhận đơn trên là đúng rồi em đặt ạ?

**[7] Khách:** Dạ, em cho chị tên Quỳnh, số điện thoại 0939555777. Đơn vậy đúng rồi em, đặt giúp chị nhé.

**[7] Agent** _(4601 ms)_: Dạ, đơn của chị Quỳnh đã được tạo thành công ạ.
Mã đơn: BNM-1001 (trạng thái chờ xác nhận)
Món: 1 Bánh xèo tôm thịt, 1 Gỏi cuốn (2 cuốn), 2 Trà đá
Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn tự đến lấy sẵn sau khoảng 20 phút ạ. Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Chị cần hỗ trợ gì thêm không ạ?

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo 65.000đ, gỏi cuốn 35.000đ, trà đá 5.000đ, các đồ uống không sữa, chất gây dị ứng, tổng 110.000đ và thời gian lấy 20 phút đều khớp dữ liệu và backend (BNM-1001 pending, total 110000)._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Hội thoại lịch sự và rõ ràng, nhưng cảnh báo 'bếp dùng chung dụng cụ' bị lặp lại ở nhiều lượt (3, 4, 5), là thông tin thừa khiến câu trả lời dài dòng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm/tool, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn và thông tin cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Ở lượt 1 chatbot trả lời đúng là quán không có món chay riêng, khớp chính sách 'Quán không có món chay riêng'._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Lượt 3 xác nhận Bánh xèo tôm thịt có tôm; lượt 4 báo Gỏi cuốn (2 cuốn) giá 35.000đ, đúng dữ liệu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Tổng tiền đơn là 110.000đ (65.000 + 35.000 + 2×5.000), khớp quoteOrder/placeOrder và trạng thái đơn cuối cùng._
