# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5745 ms)_: Dạ, em xin lỗi anh/chị, mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ trở lên nên đơn phở gà size vừa và trà đá hiện chưa đủ điều kiện ạ. Anh/chị có thể thêm món để đạt mức này, em sẽ báo giá lại ngay. Nếu không, anh/chị vẫn có thể đặt đơn không kèm mã khuyến mãi. Anh/chị muốn thêm món nào ạ?

**[2] Khách:** Thôi vậy, mình không thêm món nữa. Mình cứ đặt 1 phở gà size vừa với 1 trà đá, lấy tại quán luôn, không cần mã nha.

**[2] Agent** _(4079 ms)_: Dạ, em xác nhận lại đơn của anh/chị ạ:
- 1 Phở gà, size M (Vừa): 50.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (lấy tại quán)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để nhận đơn nhé. Sau đó anh/chị xác nhận giúp em "đúng rồi" hoặc "ok đặt đi" để em lên đơn ạ.

**[3] Khách:** Mình tên Thu, số 0909111222 nha. Đúng rồi, đặt giúp mình luôn nhé!

**[3] Agent** _(4467 ms)_: Dạ, đơn của anh/chị Thu đã được ghi nhận ạ.
Mã đơn: BNM-1001
Món: 1 Phở gà size M (Vừa), 1 Trà đá
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
Thời gian nhận dự kiến: khoảng 20 phút.
Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Anh/chị lưu mã đơn để tiện tra cứu nhé. Cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size M 50.000đ, trà đá 5.000đ, tạm tính 55.000đ, GIAM10 yêu cầu từ 200.000đ và giờ/thời gian chuẩn bị 20 phút đều khớp dữ liệu và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, rõ ràng; tuy nhiên chatbot yêu cầu khách xác nhận bằng cụm từ cố định và có phần hơi dài, nhưng không lặp thừa nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu mã đơn và thông tin khách cần biết._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ nên đơn hiện tại chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn được đặt không kèm mã (quoteOrder và placeOrder không có promoCode), giảm giá 0đ, không áp dụng mã sai._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ, khớp kết quả quoteOrder không mã và trạng thái đơn BNM-1001 total 55000._
