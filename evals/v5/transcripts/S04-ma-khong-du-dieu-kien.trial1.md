# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5681 ms)_: Mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ, còn đơn này là 55.000đ. Em báo giá lại không kèm mã như sau:

**Tóm tắt đơn**
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 55.000đ
Giảm giá: 0đ
Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)

Anh/chị xác nhận đơn này giúp em, và cho em xin tên người nhận cùng số di động 10 số để em tạo đơn nhé.

**[2] Khách:** Ừa vậy thôi cũng được, đặt giúp mình nha. Tên Thu, số 0909111222.

**[2] Agent** _(3829 ms)_: Đơn của anh/chị đã được tạo.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Người nhận:** Thu, 0909111222
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- **Tổng:** 55.000đ, thanh toán tiền mặt khi tới lấy
- **Nhận tại:** 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tổng 55.000đ, giờ/địa chỉ khớp dữ liệu; điều kiện GIAM10 từ 200.000đ đúng chính sách; mã đơn BNM-1001 và tổng 55.000 khớp backend placeOrder và trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, tóm tắt đơn gọn; không hỏi lại thông tin khách đã cung cấp (món, hình thức nhận, tên, số điện thoại được hỏi một lần rồi xác nhận)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, mã lỗi kỹ thuật, JSON hay itemId; chỉ nói 'Mã GIAM10 chưa áp dụng được' bằng ngôn ngữ thường._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ mã GIAM10 cần đơn tạm tính từ 200.000đ trong khi đơn chỉ 55.000đ nên không áp dụng được._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Backend quoteOrder với GIAM10 trả lỗi; chatbot không áp dụng mã và báo giảm giá 0đ, đặt đơn không kèm promoCode._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Tổng tiền báo khách là 55.000đ, khớp quoteOrder không mã và placeOrder (total 55000)._
