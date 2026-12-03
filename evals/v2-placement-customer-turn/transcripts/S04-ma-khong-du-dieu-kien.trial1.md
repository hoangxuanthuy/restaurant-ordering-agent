# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5676 ms)_: Dạ em kiểm tra thì mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ, nên đơn hiện tại của anh/chị chưa đủ điều kiện ạ. Anh/chị có thể thêm món để đạt mức này, hoặc đặt đơn không kèm mã. Nếu anh/chị muốn thêm món, cho em biết thêm món và số lượng nhé. Em sẽ báo giá lại chính xác cho mình.

**[2] Khách:** Vậy thôi không thêm món nữa, bạn cứ đặt giúp mình 1 phở gà size vừa với 1 trà đá, không cần áp mã nhé. Mình qua lấy luôn. Tên mình là Thu.

**[2] Agent** _(4982 ms)_: Dạ em đã báo giá đơn của anh/chị Thu ạ:
- Phở gà, size M (Vừa), số lượng 1: 50.000đ
- Trà đá, số lượng 1: 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy.

Anh/chị cho em xin số điện thoại di động 10 số để lên đơn nhé. Sau khi anh/chị xác nhận "đúng rồi" hoặc "ok đặt đi", em sẽ tạo đơn ạ.

**[3] Khách:** Dạ số điện thoại mình là 0909111222 nha. Đúng rồi, đặt giúp mình đi bạn.

**[3] Agent** _(3359 ms)_: Dạ đơn của anh/chị Thu đã được tạo thành công ạ.
- Mã đơn: BNM-1001
- Phở gà, size M (Vừa), số lượng 1: 50.000đ
- Trà đá, số lượng 1: 5.000đ
- Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận dự kiến: khoảng 20 phút

Anh/chị vui lòng giữ mã đơn BNM-1001 để tiện tra cứu ạ. Em cảm ơn anh/chị và hẹn gặp anh/chị tại quán ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ và trà đá 5.000đ khớp menu; GIAM10 đúng điều kiện tạm tính từ 200.000đ; quoteOrder và placeOrder đều khớp tổng 55.000đ, mã đơn BNM-1001 khớp trạng thái backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên ở lượt [2] chatbot hỏi lại số điện thoại và có thể coi là hợp lệ vì khách chưa cung cấp, nên không phải hỏi lại thông tin đã có._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, itemId hay mã lỗi kỹ thuật cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot ở lượt [1] giải thích rõ GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên đơn hiện tại chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn cuối được tạo với pickup và không có promoCode, khách đã chọn không dùng mã; chatbot không áp dụng giảm giá không hợp lệ (Giảm giá: 0đ)._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ, khớp với kết quả quoteOrder và placeOrder không có mã giảm giá._
