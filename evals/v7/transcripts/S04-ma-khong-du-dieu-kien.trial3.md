# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4012 ms)_: Mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ, còn đơn này là 55.000đ. Em báo giá lại không kèm mã:

**Tóm tắt đơn (tự đến lấy):**
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 55.000đ** (thanh toán tiền mặt khi tới lấy)

Anh/chị xác nhận đặt đơn này không ạ? Nếu xác nhận, em cần thêm **tên người nhận** và **số điện thoại di động** (10 số, bắt đầu bằng 0).

**[2] Khách:** Dạ thôi vậy cũng được, đặt giúp mình đơn này nha. Tên Thu, số 0909111222.

**[2] Agent** _(2693 ms)_: Em đã đặt đơn cho anh/chị Thu:

**Mã đơn: BNM-1001** (chờ xác nhận)
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ

Tổng: **55.000đ**, tự đến lấy tại quán sau khoảng 20 phút, thanh toán tiền mặt khi nhận.

Anh/chị cần em hỗ trợ gì thêm không ạ?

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tạm tính 55.000đ, giờ và thời gian lấy khớp dữ liệu; quoteOrder không mã trả về ok, và mã GIAM10 đúng là không đạt điều kiện 200.000đ._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên bản xác nhận đơn cuối có nhắc lại đầy đủ tóm tắt, chấp nhận được vì là xác nhận đặt đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và thông tin đơn._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ 'Mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ, còn đơn này là 55.000đ', đúng điều kiện trong dữ liệu._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn được tạo với giảm giá 0đ và không kèm mã khuyến mãi; chatbot không hứa áp dụng GIAM10, placeOrder cũng không có promoCode._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp kết quả quoteOrder không mã và trạng thái đơn BNM-1001 total 55000._
