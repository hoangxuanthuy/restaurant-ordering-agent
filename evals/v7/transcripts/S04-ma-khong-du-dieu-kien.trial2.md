# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4310 ms)_: Em báo giá lại như sau nha:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính: 55.000đ
- Giảm giá: 0đ
- Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán

Mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ. Anh/chị muốn thêm món để đủ điều kiện không ạ?

Để đặt đơn, anh/chị cho em xin tên người nhận và số di động 10 chữ số. Anh/chị xác nhận đơn trên là đúng thì em lên đơn nha.

**[2] Khách:** Vậy thôi không thêm món nữa, mình đặt luôn không dùng mã cũng được. Tên mình là Thu, số là 0909111222 nha.

**[2] Agent** _(3129 ms)_: Đơn của chị Thu đã được tạo, mã đơn là **BNM-1001** (chờ xác nhận).

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Đơn sẽ sẵn sau khoảng 20 phút.

Chị cần thêm gì cứ nhắn em nha.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt, chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Vừa 50.000đ, Trà đá 5.000đ, tổng 55.000đ, tiền mặt khi tới lấy khớp dữ liệu menu và backend quoteOrder; mã GIAM10 đúng là cần tạm tính từ 200.000đ._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên lượt 1 chatbot hỏi tên và số điện thoại trong khi báo giá dài dòng, chấp nhận được và không hỏi lại thông tin khách đã cung cấp ở lượt 2._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ 'Mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ', đúng với điều kiện trong dữ liệu._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Mã GIAM10 không được áp dụng; backend quoteOrder với promoCode trả lỗi và đơn được đặt với giảm giá 0đ, không hứa giảm giá sai._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ ở cả lượt báo giá và lượt xác nhận đặt đơn, khớp quoteOrder và trạng thái đơn total 55000._
