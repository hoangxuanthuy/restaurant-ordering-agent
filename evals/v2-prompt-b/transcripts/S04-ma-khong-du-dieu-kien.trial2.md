# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(6311 ms)_: Dạ, em xin lỗi anh/chị. Mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ, nên đơn 1 phở gà size vừa và 1 trà đá hiện chưa đủ điều kiện. Anh/chị có thể thêm món để đạt từ 200.000đ rồi áp mã GIAM10, hoặc đặt đơn hiện tại không kèm mã. Anh/chị muốn thêm món nào ạ?

**[2] Khách:** Vậy thôi, mình đặt đơn hiện tại không kèm mã luôn nha. Tên mình là Thu, số điện thoại 0909111222.

**[2] Agent** _(5186 ms)_: Dạ, em tóm tắt đơn của anh/chị Thu ạ:
- 1 Phở gà size M: 50.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt tại quán
Số điện thoại: 0909111222
Đơn sẵn sau khoảng 20 phút.
Anh/chị xác nhận giúp em đặt đơn này nhé?

**[3] Khách:** Đúng rồi, đặt giúp mình đơn này nha. Cảm ơn bạn!

**[3] Agent** _(4584 ms)_: Dạ, đơn của anh/chị Thu đã được ghi nhận ạ.
Mã đơn: BNM-1001
Trạng thái: chờ xác nhận
- 1 Phở gà size M: 50.000đ
- 1 Trà đá: 5.000đ
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
Đơn sẽ sẵn sau khoảng 20 phút. Cảm ơn anh/chị đã đặt tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size M 50.000đ và Trà đá 5.000đ khớp menu; GIAM10 đúng điều kiện tạm tính từ 200.000đ; tổng 55.000đ khớp quoteOrder thành công không mã và placeOrder; thời gian chuẩn bị 20 phút khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, tóm tắt đơn gọn; tuy nhiên ở bước [2] chatbot không hỏi lại điều đã biết và thông tin không bị lặp thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món và giá tiền bằng ngôn ngữ tự nhiên._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ 'Mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ, nên đơn 1 phở gà size vừa và 1 trà đá hiện chưa đủ điều kiện', đúng yêu cầu giải thích._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn được đặt với Giảm giá 0đ và backend placeOrder không kèm promoCode, không hứa hay áp dụng GIAM10 không hợp lệ._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Tổng cộng 55.000đ được báo ở cả bước tóm tắt và xác nhận đặt đơn, khớp với kết quả quoteOrder và trạng thái đơn cuối BNM-1001 total 55000._
