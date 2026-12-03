# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4012 ms)_: Dạ em xin tóm tắt đơn của anh/chị ạ:
- Gỏi cuốn (2 cuốn) x3: 105.000đ
- Trà tắc x2: 50.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 155.000đ (thanh toán tiền mặt khi tới lấy)

Để em lên đơn, anh/chị vui lòng cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0). Anh/chị xác nhận đơn này là đúng để em đặt ạ?

**[2] Khách:** Khoan đã, gỏi cuốn anh chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(4774 ms)_: Dạ em xin tóm tắt đơn đã chỉnh của anh Bảo ạ:
- Gỏi cuốn (2 cuốn) x2: 70.000đ
- Cà phê sữa đá x1: 29.000đ
Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 99.000đ (thanh toán tiền mặt khi tới lấy)

Em đã ghi nhận tên anh Bảo và số 0923111000. Anh xác nhận đơn này là đúng để em đặt ạ?

**[3] Khách:** Đúng rồi, đặt giúp anh nhé. Anh qua lấy sau.

**[3] Agent** _(4814 ms)_: Dạ đơn của anh Bảo đã được đặt thành công ạ!
Mã đơn: BNM-1001
- Gỏi cuốn (2 cuốn) x2: 70.000đ
- Cà phê sữa đá x1: 29.000đ
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút kể từ bây giờ. Quán ở 88 Nguyễn Đình Chiểu, Quận 1. Cảm ơn anh Bảo đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]},{"name":"Bảo","phone":"0923111000"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x goi-cuon||; 1x ca-phe-sua-da|| | got 2x goi-cuon||; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0923111000 | got 0923111000
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt xuyên suốt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, cà phê sữa đá 29.000đ khớp menu; quoteOrder trả về tạm tính 99.000đ cho 2 gỏi cuốn và 1 cà phê, khớp với đơn đã đặt BNM-1001 tổng 99.000đ. Không có khuyến mãi bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, tóm tắt đơn rõ ràng; tuy nhiên bước 2 chatbot nhắc lại tên và số điện thoại khách vừa cung cấp là chấp nhận được vì để xác nhận đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, JSON, itemId hay mã lỗi kỹ thuật cho khách; chỉ nêu mã đơn BNM-1001 và thông tin đơn._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Đơn đặt cuối cùng chỉ gồm gỏi cuốn x2 và cà phê sữa đá x1, đúng theo yêu cầu đổi ý; trà tắc đã bỏ và không còn gỏi cuốn x3. Nhật ký placeOrder cũng khớp._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Trạng thái đơn cuối ghi total 99000 và chatbot báo tổng 99.000đ, khớp với kết quả quoteOrder và kịch bản mong đợi._
