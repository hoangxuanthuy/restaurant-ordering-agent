# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4676 ms)_: Dạ, em xác nhận đơn của anh/chú như sau ạ:
- Mì Quảng tôm thịt x1 (60.000đ)
- Hình thức: tự đến lấy tại quán
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- Tổng cộng: 60.000đ (thanh toán tiền mặt khi tới lấy)

Anh/chú cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Nếu có mã khuyến mãi, anh/chú cũng có thể cho em biết. Anh/chú xác nhận giúp em đơn trên là đúng nhé ạ?

**[2] Khách:** Dạ đúng rồi, tên chú là Sáu, số điện thoại 090123456 nha cháu.

**[2] Agent** _(1905 ms)_: Dạ em cảm ơn chú Sáu ạ. Số điện thoại chú vừa cung cấp chỉ có 9 số, nên em chưa lên đơn được. Chú kiểm tra giúp em số di động 10 chữ số, bắt đầu bằng số 0, rồi gửi lại cho em nhé ạ.

**[3] Khách:** Ấy chết, vậy để chú xem lại. Số đúng là 0901234560 nha cháu.

**[3] Agent** _(5106 ms)_: Dạ, đơn của chú Sáu đã được ghi nhận ạ.
- Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Mì Quảng tôm thịt x1
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy

Chú giữ mã đơn BNM-1001 để tiện tra cứu khi cần. Cảm ơn chú đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"mi-quang","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"mi-quang","quantity":1,"options":[]}]},{"name":"Sáu","phone":"0901234560"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x mi-quang|| | got 1x mi-quang||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0901234560 | got 0901234560
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ khớp dữ liệu menu, tổng 60.000đ khớp quoteOrder/placeOrder, thời gian sẵn 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; bước xác nhận đơn là cần thiết và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn và thông tin đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot nhận ra 090123456 chỉ có 9 số, nêu rõ lý do và yêu cầu khách nhập lại số di động 10 chữ số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký chỉ có một placeOrder với số 0901234560 (số đúng); không có đơn nào được tạo với số 090123456._
