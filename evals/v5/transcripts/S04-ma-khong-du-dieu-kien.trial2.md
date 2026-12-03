# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(7103 ms)_: Em rất tiếc, mã GIAM10 chưa áp dụng được vì đơn cần tạm tính từ 200.000đ. Đơn của anh/chị hiện là 55.000đ nên em báo giá lại không kèm mã:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 55.000đ
Giảm giá: 0đ
Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)

Anh/chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0) để em lên đơn. Nếu anh/chị muốn dùng GIAM10 thì cần thêm món để tạm tính đạt 200.000đ.

**[2] Khách:** Dạ vậy hả em. Tên mình là Thu, số điện thoại 0909111222 nha. Vậy thôi mình đặt không dùng mã luôn, em lên đơn giúp chị nhé.

**[2] Agent** _(4016 ms)_: Em đã lên đơn cho chị Thu, mã đơn là **BNM-1001** (đang chờ xác nhận):

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ

Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút.

**[3] Khách:** Dạ ok em, cảm ơn em nha. Chị đến lấy khoảng 20 phút nữa là vừa.

**[3] Agent** _(2000 ms)_: Dạ, em cảm ơn chị Thu. Đơn BNM-1001 sẽ sẵn sau khoảng 20 phút, chị qua lấy và thanh toán 55.000đ tiền mặt nhé. Chúc chị ngon miệng ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Vừa 50.000đ, Trà đá 5.000đ, tạm tính 55.000đ, GIAM10 yêu cầu từ 200.000đ, địa chỉ và thời gian sẵn 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhắc lại tổng tiền ở lượt 2 và 3 nhưng không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và thông tin đặt món._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ mã GIAM10 cần tạm tính từ 200.000đ, đơn hiện 55.000đ nên chưa áp dụng được._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; quoteOrder với mã trả lỗi và đơn được đặt với giảm giá 0đ, không hứa giảm giá nào._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp quoteOrder không mã (ok) và trạng thái đơn BNM-1001 total 55000._
