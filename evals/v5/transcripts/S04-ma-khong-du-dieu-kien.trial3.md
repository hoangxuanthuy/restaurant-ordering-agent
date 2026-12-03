# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5431 ms)_: Mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ, còn đơn của anh/chị hiện là 55.000đ.

Báo giá không kèm mã:
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính: 55.000đ
- Giảm giá: 0đ
- Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Q.1, sẵn sau khoảng 20 phút

Anh/chị xác nhận đặt đơn này không ạ? Cho em xin tên người nhận và số di động 10 số để em tạo đơn.

**[2] Khách:** Ủa sao vậy bạn, mã GIAM10 không dùng được hả? Thôi được rồi, vậy đặt giúp mình không dùng mã nha. Tên Thu, số 0909111222.

**[2] Agent** _(3927 ms)_: Dạ, em đã đặt đơn cho anh/chị Thu:

- Mã đơn: **BNM-1001** (chờ xác nhận)
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tổng: **55.000đ**, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Q.1, sẵn sau khoảng 20 phút

Anh/chị giữ mã BNM-1001 nếu cần tra cứu hoặc huỷ đơn. Cảm ơn anh/chị đã đặt ạ.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tạm tính và tổng 55.000đ, hình thức tự đến lấy đều khớp dữ liệu menu và quoteOrder không kèm mã; điều kiện GIAM10 từ 200.000đ đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại, món)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ mã GIAM10 cần đơn tạm tính từ 200.000đ, đơn hiện 55.000đ nên chưa áp dụng được._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Lần quoteOrder có GIAM10 trả về lỗi và đơn được đặt không kèm mã; chatbot không áp dụng giảm giá nào._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Tổng 55.000đ được báo cho khách, khớp với báo giá backend (quoteOrder không mã ok) và trạng thái đơn total 55000._
