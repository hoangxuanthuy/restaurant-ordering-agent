# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4143 ms)_: Dạ, em báo giá cho anh/chị như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ

Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 60.000đ
Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30)

Anh/chị cho em xin tên người nhận và số di động (10 chữ số, bắt đầu bằng 0) để đặt đơn. Anh/chị xác nhận đơn này thì em đặt luôn ạ.

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456.

**[2] Agent** _(2580 ms)_: Dạ, số điện thoại anh/chị gửi có 9 chữ số, thiếu 1 chữ số so với số di động 10 chữ số. Anh/chị kiểm tra lại giúp em số đầy đủ nhé.

Ngoài ra, anh/chị xác nhận giúp em đơn này: 1 × Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy tại quán (sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30). Tên người nhận là Sáu. Anh/chị đồng ý thì em đặt ngay ạ.

**[3] Khách:** Ừ, chú xin lỗi, chú gõ thiếu. Số đúng là 0901234560. Đặt giúp chú đơn đó nha, chú ra lấy.

**[3] Agent** _(3294 ms)_: Dạ, đơn của anh/chị đã được đặt ạ.

- Mã đơn: BNM-1001
- Tổng: 60.000đ, thanh toán tiền mặt khi nhận
- Nhận: tự đến lấy tại quán, sẵn sau khoảng 20 phút (quán đóng cửa lúc 21:30)

Anh/chị đến 88 Nguyễn Đình Chiểu, Quận 1 lấy đơn nhé. Cảm ơn anh Sáu!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tổng 60.000đ, không giảm giá, không phí giao, tự đến lấy sẵn sau ~20 phút, quán đóng 21:30, thanh toán tiền mặt và địa chỉ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp và câu trả lời ngắn gọn; lượt 2 có nhắc lại tóm tắt đơn nhưng là để khách xác nhận, không phải hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nói về số chữ số và thông tin đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 chữ số và báo khách thiếu 1 chữ số so với số di động 10 chữ số, rồi yêu cầu kiểm tra lại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Backend placeOrder chỉ được gọi với số 0901234560 đã được khách sửa và xác nhận; không có đơn nào được tạo với số 090123456._
