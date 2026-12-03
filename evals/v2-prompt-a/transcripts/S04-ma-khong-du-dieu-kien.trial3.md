# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4653 ms)_: Dạ, em xin lỗi anh/chị, mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ, còn đơn hiện tại (1 phở gà size vừa và 1 trà đá) chưa đủ điều kiện. Anh/chị có thể thêm món để đạt 200.000đ để dùng mã, hoặc đặt đơn không kèm mã. Anh/chị muốn em báo giá lại theo hướng nào ạ?

**[2] Khách:** Vậy thôi, mình không thêm món nữa. Bạn đặt giúp mình đơn không mã nha, 1 phở gà size vừa với 1 trà đá, qua lấy.

**[2] Agent** _(2799 ms)_: Dạ, em xin đọc lại đơn của anh/chị:
- 1 Phở gà size M (Vừa): 50.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Để đặt đơn, anh/chị vui lòng cho em tên người nhận và số điện thoại di động 10 số (bắt đầu bằng 0). Sau đó anh/chị xác nhận giúp em "đúng rồi" hoặc "ok đặt đi" để em lên đơn ạ.

**[3] Khách:** Dạ mình tên Thu, số điện thoại 0909111222. Đúng rồi, đặt giúp mình nha, mình qua lấy.

**[3] Agent** _(2953 ms)_: Dạ, em đã lên đơn cho anh/chị Thu ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: 1 Phở gà size M (Vừa) 50.000đ, 1 Trà đá 5.000đ
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sàng sau khoảng 20 phút. Anh/chị vui lòng giữ mã đơn và số điện thoại 0909111222 để tiện tra cứu. Hẹn gặp anh/chị tại Bếp Nhà Mình, 88 Nguyễn Đình Chiểu, Quận 1 ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở gà size M 50.000đ và Trà đá 5.000đ khớp menu; GIAM10 yêu cầu tạm tính từ 200.000đ khớp chính sách; tổng 55.000đ khớp quoteOrder không mã._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự và đúng trọng tâm, nhưng bước đọc lại đơn có liệt kê và hỏi lại đầy đủ; phản hồi xác nhận đơn cũng lặp lại thông tin đã nói, nhìn chung vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nêu rõ mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ và đơn 1 phở gà + 1 trà đá chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn được đặt với fulfillment pickup và không mã khuyến mãi; quoteOrder có GIAM10 đã báo lỗi nên không áp dụng giảm giá không hợp lệ, placeOrder không kèm promoCode._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ ở cả bước xác nhận và sau khi lên đơn, khớp kết quả quoteOrder và placeOrder (total 55000)._
