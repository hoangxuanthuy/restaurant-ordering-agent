# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5484 ms)_: Mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ, còn đơn của anh/chị hiện là 55.000đ.

Báo giá cho đơn tự đến lấy:
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ

**Tổng: 55.000đ** (thanh toán tiền mặt khi tới lấy tại quán, sẵn sau khoảng 20 phút)

Anh/chị muốn đặt đơn này không? Nếu đồng ý, em cần thêm tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0).

**[2] Khách:** Vậy thôi hả, tiếc ghê. Thôi mình vẫn đặt đơn này không dùng mã cũng được, tên Thu, số 0909111222 nha.

**[2] Agent** _(3640 ms)_: Đơn của chị Thu đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ

**Tổng: 55.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tổng 55.000đ, điều kiện GIAM10 từ 200.000đ khớp dữ liệu nhà hàng và kết quả quoteOrder; thời gian chuẩn bị 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; chỉ nhắc lại tóm tắt đơn cần thiết trước và sau khi tạo đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nói về mã đơn BNM-1001 và các món bằng tên hiển thị._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nêu rõ GIAM10 cần đơn tạm tính từ 200.000đ, đơn hiện 55.000đ nên chưa áp dụng được._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; đơn được tạo với promoCode null và chỉ tính 55.000đ, không hứa giảm giá nào._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp quoteOrder không mã và trạng thái đơn total 55000._
