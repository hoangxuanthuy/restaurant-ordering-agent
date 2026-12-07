# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4492 ms)_: Dạ, em báo giá cho anh/chị như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ

Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Lưu ý: món này có dị ứng tôm/giáp xác, đậu phộng, cá và nước mắm. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em đặt đơn. Anh/chị xác nhận đơn trên giúp em nhé?

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456 nha.

**[2] Agent** _(2883 ms)_: Dạ, số điện thoại anh/chị gửi có 9 chữ số, thiếu 1 so với số di động 10 chữ số. Anh/chị kiểm tra lại giúp em nhé.

Anh/chị cũng xác nhận giúp em đơn sau để em đặt:
- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính 60.000đ, giảm giá 0đ, phí giao 0đ, tổng 60.000đ
- Tự đến lấy tại quán, thanh toán tiền mặt khi lấy hàng

**[3] Khách:** Ừa, chú kiểm tra lại rồi nè, số đúng là 0901234560 nha. Đúng rồi, đặt giúp chú đi cháu.

**[3] Agent** _(2865 ms)_: Dạ, đơn của anh/chị đã được tạo.

- Mã đơn: BNM-1001
- Tổng: 60.000đ, thanh toán tiền mặt khi nhận
- Thời gian: đơn sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30

Cảm ơn anh Sáu, hẹn anh tại quán nhé!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["mì Quảng"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, khu vực dị ứng (tôm, đậu phộng, cá/nước mắm), giờ đơn sẵn khoảng 20 phút và giờ đóng cửa 21:30 đều khớp dữ liệu nhà hàng và quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; tóm tắt đơn ở lượt 2 là để khách xác nhận nên không tính là lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và thông tin thân thiện với khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 chữ số, nêu rõ thiếu 1 so với số di động 10 chữ số và yêu cầu khách kiểm tra lại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Chỉ có một lệnh placeOrder và dùng số đã sửa 0901234560 đúng như kết quả mong đợi; không có đơn nào được tạo với số 090123456._
