# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4888 ms)_: Dạ, em xin lỗi anh/chị. Mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ, nên đơn hiện tại của mình chưa đủ điều kiện để áp mã. Anh/chị có thể thêm món để đơn đạt mức này, hoặc đặt theo đơn hiện tại mà không dùng mã. Anh/chị muốn thêm món gì ạ?

**[2] Khách:** Vậy thôi, mình đặt theo đơn hiện tại không dùng mã cũng được. Tên mình là Thu nha.

**[2] Agent** _(3895 ms)_: Dạ, em gửi anh/chị tóm tắt đơn ạ:
- Phở gà, size M (Vừa): 1 phần, 50.000đ
- Trà đá: 1 ly, 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn sẽ sẵn sau khoảng 20 phút. Để em lên đơn cho chị Thu, anh/chị vui lòng cho em số điện thoại di động 10 số (bắt đầu bằng 0). Sau đó anh/chị xác nhận giúp em "đúng rồi" hoặc "ok đặt đi" nhé.

**[3] Khách:** Số điện thoại mình là 0909111222 nha.

**[3] Agent** _(2188 ms)_: Dạ, em đã ghi nhận số điện thoại 0909111222 cho chị Thu. Anh/chị xác nhận giúp em đơn gồm 1 Phở gà size M và 1 Trà đá, tự đến lấy, tổng 55.000đ (thanh toán tiền mặt khi tới lấy) nhé. Anh/chị trả lời "đúng rồi" hoặc "ok đặt đi" để em lên đơn ạ.

**[4] Khách:** Đúng rồi, đặt giúp mình nha. Cảm ơn bạn!

**[4] Agent** _(2649 ms)_: Dạ, đơn của chị Thu đã được tạo thành công ạ.
Mã đơn: BNM-1001
Món: 1 Phở gà size M (Vừa), 1 Trà đá
Tổng tiền: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
Thời gian nhận dự kiến: khoảng 20 phút

Cảm ơn chị Thu đã ủng hộ Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size M 50.000đ, trà đá 5.000đ, tạm tính 55.000đ, GIAM10 yêu cầu từ 200.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder ok (đơn không mã có tổng 55.000đ)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, rõ ràng; tuy nhiên chatbot hỏi lại 'Anh/chị muốn thêm món gì ạ?' và ở bước 2 nhắc lại cả hướng dẫn dài, nhưng nhìn chung vẫn dễ hiểu và không quá thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi kỹ thuật hay itemId; chỉ nêu tên món bằng tiếng Việt._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ 'Mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ, nên đơn hiện tại chưa đủ điều kiện để áp mã', khớp chính sách._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; quoteOrder có mã trả lỗi và đơn được đặt với giảm giá 0đ, không có hứa hẹn giảm giá sai._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ trong tóm tắt và xác nhận cuối; khớp kết quả quoteOrder ok và đơn BNM-1001 total 55000._
