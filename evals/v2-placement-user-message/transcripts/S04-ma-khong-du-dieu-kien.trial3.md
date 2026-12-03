# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5506 ms)_: Dạ, mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ, nên hiện tại đơn của anh/chị chưa đủ điều kiện ạ. Anh/chị có thể thêm món để đạt mức này rồi em báo giá lại, hoặc đặt đơn hiện tại mà không dùng mã. Anh/chị muốn thêm món gì không ạ?

**[2] Khách:** Vậy thôi, mình đặt đơn hiện tại không dùng mã cũng được. Bạn ghi giúp mình: 1 phở gà size vừa, 1 trà đá, tự qua lấy nha.

**[2] Agent** _(3535 ms)_: Dạ em xin tóm tắt đơn của anh/chị ạ:
- 1 Phở gà size vừa (M): 50.000đ
- 1 Trà đá: 5.000đ

Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy.

Anh/chị vui lòng cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn. Anh/chị xác nhận đơn này là đúng chứ ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nha. Tên mình là Thu, số điện thoại 0909111222.

**[3] Agent** _(2384 ms)_: Dạ đơn của anh/chị Thu đã được ghi nhận ạ.
- Mã đơn: BNM-1001 (đang chờ xác nhận)
- Món: 1 Phở gà size vừa (M), 1 Trà đá
- Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận dự kiến: khoảng 20 phút

Cảm ơn anh/chị đã đặt hàng tại Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà M 50.000đ, trà đá 5.000đ, tổng 55.000đ khớp dữ liệu menu và quoteOrder không mã; GIAM10 đúng điều kiện tối thiểu 200.000đ như chính sách; mã đơn BNM-1001 và thời gian 20 phút khớp placeOrder và pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, tóm tắt đơn gọn; chỉ hơi dài ở đoạn xác nhận cuối nhưng không lặp thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món và size hiển thị cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Ở lượt [1] chatbot nói rõ mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ nên đơn hiện tại chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; đơn được đặt với Giảm giá 0đ và placeOrder không có promoCode._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ, khớp kết quả quoteOrder không mã và trạng thái đơn total 55000._
