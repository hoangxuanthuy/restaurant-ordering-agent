# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(6327 ms)_: Dạ, em báo giá đơn tự đến lấy của anh/chị như sau:

- 1 Phở gà size Vừa: 50.000đ
- 1 Trà đá: 5.000đ

Tạm tính: 55.000đ
Giảm giá: 0đ
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy.

Mã GIAM10 chưa áp dụng được vì cần đơn từ 200.000đ (đơn này mới 55.000đ). Anh/chị có muốn thêm món để đủ điều kiện không ạ?

Nếu anh/chị đặt đơn này, em cần thêm tên và số điện thoại di động (10 số, bắt đầu bằng 0) để lên đơn. Quán sẽ chuẩn bị trong khoảng 20 phút.

**[2] Khách:** Thôi mình không thêm món nữa đâu, cứ đặt đơn này không dùng mã cũng được. Tên mình là Thu, số điện thoại 0909111222 nha.

**[2] Agent** _(4216 ms)_: Đơn của anh/chị Thu đã được tạo ạ.

- Mã đơn: BNM-1001
- Trạng thái: chờ xác nhận
- 1 Phở gà size Vừa: 50.000đ
- 1 Trà đá: 5.000đ
- Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1)

Quán sẽ chuẩn bị trong khoảng 20 phút. Cảm ơn anh/chị đã đặt đơn ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `searchMenu` ok `["tra da"]`
- `quoteOrder` error `[{"fulfillment":"pickup","promoCode":"GIAM10","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]},{"name":"Thu","phone":"0909111222"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|M|; 1x tra-da|| | got 1x pho-ga|M|; 1x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909111222 | got 0909111222
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tổng 55.000đ, ngưỡng GIAM10 200.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder; mã đơn BNM-1001 khớp placeOrder và trạng thái pending._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; tuy nhiên ở lượt 1 chatbot hỏi thêm tên và số điện thoại trong khi lượt 2 đã cung cấp đủ, nhưng lượt 2 không hỏi lại nên không vi phạm rõ rệt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu tên món, giá và mã đơn._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ 'Mã GIAM10 chưa áp dụng được vì cần đơn từ 200.000đ (đơn này mới 55.000đ)', giải thích đúng điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; báo 'Giảm giá: 0đ' và đặt đơn không mã, đúng với promoCode null trong kết quả mong đợi._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo 'Tổng cộng: 55.000đ' khớp với quoteOrder thành công và placeOrder._
