# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4537 ms)_: Em xin lỗi anh/chị, mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ, còn đơn này là 55.000đ.

Báo giá đơn tự đến lấy:
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- **Tổng: 55.000đ** (tiền mặt khi tới lấy tại quán)
- Sẵn sau khoảng 20 phút.

Anh/chị xác nhận đặt đơn này không ạ? Nếu xác nhận, em cần thêm tên người nhận và số di động 10 số để tạo đơn.

**[2] Khách:** Vậy thôi cũng được, mình vẫn đặt không dùng mã nha. Tên mình là Thu, số điện thoại 0909111222.

**[2] Agent** _(2819 ms)_: Em đã tạo đơn cho anh/chị Thu.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- **Tổng: 55.000đ**, thanh toán tiền mặt khi tới lấy
- Nhận tại quán 88 Nguyễn Đình Chiểu, sau khoảng 20 phút.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, GIAM10 yêu cầu tạm tính từ 200.000đ, thời gian sẵn sàng 20 phút đều khớp dữ liệu; địa chỉ quán cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và khá ngắn gọn; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nêu rõ GIAM10 cần tạm tính từ 200.000đ trong khi đơn chỉ 55.000đ, nên không áp dụng được._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; backend quoteOrder với mã báo lỗi và đơn được đặt lại không có promoCode._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp quoteOrder không mã (ok) và placeOrder/trạng thái đơn total 55000._
