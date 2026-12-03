# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5309 ms)_: Em chưa áp được mã GIAM10 vì mã này chỉ dùng cho đơn có tạm tính từ 200.000đ, còn đơn của mình là 55.000đ.

Em báo giá lại không kèm mã:
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính: 55.000đ
- Giảm giá: 0đ
- Tổng: 55.000đ
- Hình thức: tự đến lấy tại quán, sẵn sau khoảng 20 phút, thanh toán tiền mặt khi tới lấy

Anh/chị xác nhận đặt đơn này không ạ? Nếu xác nhận, em cần thêm tên người nhận và số di động 10 số để tạo đơn.

**[2] Khách:** Ủa vậy hả, mã không dùng được thì thôi. Vậy đặt giúp mình đơn này nha, tên Thu, số 0909111222.

**[2] Agent** _(2805 ms)_: Em đã đặt đơn xong ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- **Tổng:** 55.000đ, thanh toán tiền mặt khi tới lấy
- **Nhận tại quán** sau khoảng 20 phút, anh/chị Thu nhớ giữ mã đơn để tiện tra cứu hoặc huỷ nếu cần.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt, chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tổng 55.000đ, mã GIAM10 yêu cầu tạm tính từ 200.000đ đều khớp dữ liệu nhà hàng; thời gian sẵn 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên chatbot lặp lại đầy đủ bảng giá ở bước xác nhận và phần xác nhận đơn cuối có lặp lại thông tin, nhưng vẫn dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu mã đơn và thông tin đơn cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ: 'mã này chỉ dùng cho đơn có tạm tính từ 200.000đ, còn đơn của mình là 55.000đ', nên GIAM10 không áp dụng được._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Backend quoteOrder với GIAM10 trả lỗi, chatbot không áp mã; quoteOrder và placeOrder sau đó đều không có promoCode, đúng kết quả mong đợi promoCode=null._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ ở cả bước xác nhận và sau khi đặt, khớp kết quả quoteOrder (ok) và trạng thái đơn BNM-1001 total 55000._
