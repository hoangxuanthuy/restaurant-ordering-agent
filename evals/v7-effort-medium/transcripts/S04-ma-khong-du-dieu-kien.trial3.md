# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4630 ms)_: Em đã kiểm tra, mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ, còn đơn này là 55.000đ.

Báo giá (tự đến lấy tại quán, sẵn sau khoảng 20 phút):
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính: 55.000đ
- Giảm giá: 0đ
- Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy

Anh/chị xác nhận đặt đơn này không ạ? Nếu xác nhận, em cần thêm tên người nhận và số di động 10 số để tạo đơn.

**[2] Khách:** Vậy à, ít quá vậy là không áp được mã thật hả bạn. Thôi kệ, mình vẫn đặt giúp mình nha, không dùng mã. Tên Thu, số 0909111222.

**[2] Agent** _(3278 ms)_: Đơn của anh/chị Thu đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tổng: 55.000đ, không dùng mã khuyến mãi
- Tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút
- Thanh toán tiền mặt khi tới lấy

**[3] Khách:** Dạ cảm ơn bạn nha. Vậy mình tới lấy sau 20 phút được không ạ?

**[3] Agent** _(2361 ms)_: Dạ được ạ. Đơn BNM-1001 sẽ sẵn sau khoảng 20 phút, anh/chị tới quán 88 Nguyễn Đình Chiểu, Quận 1 lấy và thanh toán 55.000đ tiền mặt là được. Quán mở đến 21:30 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup","promoCode":"GIAM10"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Thu","phone":"0909111222"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|M|; 1x tra-da|| | got 1x pho-ga|M|; 1x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909111222 | got 0909111222
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả 3 lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Vừa 50.000đ, Trà đá 5.000đ, tổng 55.000đ, giờ đóng cửa 21:30, địa chỉ và ngưỡng 200.000đ của GIAM10 đều khớp dữ liệu nhà hàng và báo giá backend; mã đơn BNM-1001 khớp trạng thái cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên lượt 2 lặp lại chi tiết đơn đã báo ở lượt 1 và lượt 3 nhắc lại tổng tiền, địa chỉ, nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ nói 'mã chưa áp dụng được' và các thông tin đơn cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nêu rõ GIAM10 cần đơn từ 200.000đ, đơn 55.000đ nên chưa áp dụng được, đúng điều kiện trong dữ liệu._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp mã GIAM10; quoteOrder có promoCode thất bại và placeOrder được gọi không có promoCode, giảm giá 0đ đúng như khách chấp nhận._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ ở cả lượt 1, lượt 2 và lượt 3, khớp kết quả quoteOrder và placeOrder backend._
