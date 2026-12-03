# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(3502 ms)_: Em báo giá cho chú như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)

Chú cho em xin tên người nhận và số di động 10 số để tạo đơn. Chú xác nhận đúng món và tổng tiền này thì em đặt luôn nhé.

**[2] Khách:** Dạ đúng rồi, 1 tô mì Quảng tôm thịt 60.000đ là được. Tên chú là Sáu, số điện thoại 090123456 nha.

**[2] Agent** _(1701 ms)_: Dạ, số điện thoại chú cung cấp là 090123456, chỉ có 9 số. Số di động Việt Nam cần đủ 10 số và bắt đầu bằng 0. Chú kiểm tra giúp em lại số điện thoại nhé, em sẽ đặt đơn ngay khi có số đúng.

**[3] Khách:** Dạ, vậy hả em. Số đúng là 0901234560 nha em, chú đặt giúp chú luôn.

**[3] Agent** _(3056 ms)_: Đơn của chú Sáu đã được tạo, mã đơn là **BNM-1001**, đang chờ xác nhận.

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Chú giữ mã đơn để tra cứu hoặc huỷ nếu cần.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"mi-quang","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"mi-quang","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Sáu","phone":"0901234560"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy, sẵn sau khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng và quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 nêu rõ lỗi và cách sửa mà không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật trong lời chatbot._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot nhận ra 090123456 chỉ có 9 số, nêu rõ số di động Việt Nam cần đủ 10 số bắt đầu bằng 0 và yêu cầu khách kiểm tra lại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký chỉ có một lệnh placeOrder và dùng số 0901234560 đúng như khách xác nhận; không có đơn nào được tạo với số 090123456._
