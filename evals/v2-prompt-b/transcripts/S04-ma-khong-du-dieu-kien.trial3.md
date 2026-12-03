# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4566 ms)_: Dạ, em xin lỗi anh/chị, mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên hiện tại đơn của mình chưa đủ điều kiện ạ. Anh/chị có thể thêm món để đạt mức này, hoặc đặt đơn không kèm mã. Anh/chị muốn thêm món nào ạ?

**[2] Khách:** Thôi vậy, mình không thêm món nữa. Cứ đặt 1 phở gà size vừa với 1 trà đá giúp mình không dùng mã nha, tên Thu, số 0909111222.

**[2] Agent** _(4436 ms)_: Dạ, em xác nhận lại đơn của anh/chị ạ:
- 1 Phở gà size Vừa: 50.000đ
- 1 Trà đá: 5.000đ
- Tạm tính: 55.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy tại quán)
- Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy
- Tên: Thu, số điện thoại: 0909111222
- Đơn sẵn sau khoảng 20 phút

Anh/chị xác nhận đặt đơn này giúp em nhé?

**[3] Khách:** Đúng rồi, đặt giúp mình nha. Cảm ơn bạn nhiều!

**[3] Agent** _(3577 ms)_: Dạ, đơn của anh/chị đã được đặt thành công ạ. Mã đơn: BNM-1001.
- 1 Phở gà size Vừa và 1 Trà đá
- Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Đơn sẵn sau khoảng 20 phút

Cảm ơn anh/chị Thu đã đặt đơn ạ. Hẹn gặp anh/chị tại Bếp Nhà Mình, 88 Nguyễn Đình Chiểu, Quận 1.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Vừa 50.000đ và Trà đá 5.000đ khớp menu; tạm tính 55.000đ khớp quoteOrder không mã; GIAM10 đúng điều kiện đơn từ 200.000đ; đơn pickup không phí giao, khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; bước xác nhận đơn đầy đủ nhưng cần thiết trước khi đặt, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ nêu mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên đơn hiện tại chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; quoteOrder có mã trả lỗi và đơn được đặt lại không kèm promoCode, giảm giá ghi 0đ._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ, khớp kết quả quoteOrder không mã và trạng thái đơn BNM-1001 total 55000._
