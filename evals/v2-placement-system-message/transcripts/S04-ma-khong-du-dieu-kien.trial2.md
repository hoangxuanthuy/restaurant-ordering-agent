# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(8159 ms)_: Dạ, đơn của anh/chị hiện chưa đủ điều kiện áp mã GIAM10 ạ. Mã này chỉ áp dụng cho đơn có tạm tính từ 200.000đ trở lên. Anh/chị có muốn thêm món để đủ điều kiện không ạ? Nếu không, em có thể báo giá đơn phở gà size vừa và trà đá để anh/chị tự lấy tại quán, không áp mã. Anh/chị cho em biết ý kiến nhé.

**[2] Khách:** Vậy thôi chị đặt không dùng mã cũng được, bạn báo giá giúp chị rồi chị qua lấy nha.

**[2] Agent** _(4658 ms)_: Dạ em báo giá đơn của chị ạ:
- Phở gà size vừa (M): 1 phần, 50.000đ
- Trà đá: 1 ly, 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ (không áp mã)
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Chị xác nhận giúp em là đơn trên đúng ý chị chưa ạ?

**[3] Khách:** Đúng rồi bạn, đặt giúp chị nha. Tên chị là Thu, số điện thoại 0909111222.

**[3] Agent** _(4226 ms)_: Dạ đơn của chị Thu đã được ghi nhận ạ.
Mã đơn: BNM-1001 (đang chờ xác nhận)
Món: 1 phở gà size vừa (M) và 1 trà đá
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
Đơn sẵn sau khoảng 20 phút kể từ bây giờ.
Chị giữ mã đơn BNM-1001 và số điện thoại 0909111222 để tra cứu hoặc huỷ đơn khi cần. Cảm ơn chị đã đặt quán Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, điều kiện GIAM10 từ 200.000đ đều khớp dữ liệu; báo giá khớp kết quả quoteOrder không mã (ok). Thời gian sẵn khoảng 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự, ngắn gọn; tuy nhiên ở lượt 3 chatbot nhắc lại gần như toàn bộ thông tin đơn, chấp nhận được vì là xác nhận đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON hay itemId; chỉ dùng tên món và mã đơn cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nêu rõ GIAM10 chỉ áp dụng cho đơn tạm tính từ 200.000đ nên đơn hiện tại chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp mã; báo giảm giá 0đ và quoteOrder không gửi promoCode sau khi bị lỗi, placeOrder cũng không có mã._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp với đơn đặt và trạng thái đơn cuối cùng total 55000._
