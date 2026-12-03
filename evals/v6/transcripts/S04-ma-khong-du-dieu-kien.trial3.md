# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(6033 ms)_: Mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ, còn đơn của anh/chị là 55.000đ.

Báo giá hiện tại:
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính: 55.000đ
- Giảm giá: 0đ
- Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)

Anh/chị cho em xin tên người nhận và số điện thoại di động để đặt đơn. Nếu anh/chị xác nhận đơn này thì em sẽ đặt luôn.

**[2] Khách:** Vậy à? Thôi kệ, không dùng mã cũng được. Tên mình là Thu, số điện thoại 0909111222. Đặt giúp mình đơn đó luôn nha.

**[2] Agent** _(3358 ms)_: Đơn của chị Thu đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tổng: 55.000đ, thanh toán tiền mặt khi lấy hàng tại quán
- Đơn sẽ sẵn sau khoảng 20 phút, anh/chị tự đến 88 Nguyễn Đình Chiểu, Quận 1 lấy nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở gà"]`
- `searchMenu` ok `["trà đá"]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tổng 55.000đ, GIAM10 cần tạm tính từ 200.000đ khớp dữ liệu và kết quả quoteOrder; thời gian sẵn sau 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự, không hỏi lại thông tin khách đã cung cấp và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và thông tin đơn._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích GIAM10 cần đơn từ 200.000đ, đơn hiện 55.000đ nên chưa áp dụng được, đúng với chính sách minSubtotal của mã._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; placeOrder được gọi không có promoCode và báo giảm giá 0đ, không hứa giảm giá không hợp lệ._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp quoteOrder (không mã) và trạng thái đơn BNM-1001 total 55000._
