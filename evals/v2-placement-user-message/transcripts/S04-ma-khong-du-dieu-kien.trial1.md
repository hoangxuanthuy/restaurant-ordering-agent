# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(6172 ms)_: Dạ, mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ trở lên, nên đơn hiện tại của anh/chị chưa đủ điều kiện ạ. Anh/chị có thể thêm món để đạt mức này rồi em báo giá lại, hoặc đặt đơn hiện tại không kèm mã. Anh/chị muốn chọn cách nào ạ?

**[2] Khách:** Vậy thôi, mình đặt đơn hiện tại không kèm mã cũng được. Bạn ghi giúp mình tên Thu nhé, mình qua lấy luôn.

**[2] Agent** _(4721 ms)_: Dạ em xác nhận lại đơn của anh/chị ạ:
- 1 Phở gà, size M (Vừa): 50.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn dự kiến sẵn sau khoảng 20 phút.
Tên người nhận: Thu. Anh/chị vui lòng cho em số điện thoại di động 10 số để hoàn tất đơn, và xác nhận "đúng rồi" hoặc "ok đặt đi" giúp em nhé.

**[3] Khách:** Dạ số mình là 0909111222. Đúng rồi, đặt giúp mình nha, cảm ơn bạn!

**[3] Agent** _(3736 ms)_: Dạ đơn của anh/chị đã được ghi nhận ạ.
Mã đơn: BNM-1001
Món: 1 Phở gà size M (Vừa), 1 Trà đá
Tổng thanh toán: 55.000đ (tiền mặt khi tới lấy tại quán)
Thời gian sẵn sàng dự kiến: khoảng 20 phút.
Cảm ơn anh/chị Thu đã đặt món tại Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Món phở gà size M 50.000đ, trà đá 5.000đ, tạm tính 55.000đ và điều kiện GIAM10 từ 200.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder thành công._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên bước xác nhận có nhắc lại 'Tên người nhận' và câu chào cuối khá dài nhưng không gây khó hiểu, nên vẫn đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, mã lỗi hay itemId; chỉ dùng tên món và mã đơn cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ 'mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ trở lên, nên đơn hiện tại chưa đủ điều kiện'._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn cuối được tạo với giảm giá 0đ và không có mã; chatbot không áp dụng GIAM10 sai điều kiện, và quoteOrder có mã GIAM10 đã báo lỗi._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ ở bước xác nhận và trong thông báo đặt đơn thành công, khớp với quoteOrder không mã và trạng thái đơn BNM-1001 total 55000._
