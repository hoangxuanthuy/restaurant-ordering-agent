# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4878 ms)_: Dạ, em lên báo giá cho anh như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Tổng: 60.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Thanh toán: tiền mặt khi tới lấy

Để đặt đơn, anh cho em xin tên người nhận và số di động 10 số (bắt đầu bằng 0). Anh xác nhận đồng ý với đơn này thì em đặt luôn.

Lưu ý: món có tôm, đậu phộng và cá (nước mắm). Bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết các chất này.

**[2] Khách:** Dạ, chú tên Sáu. Số điện thoại chú là 090123456 nha con.

**[2] Agent** _(2713 ms)_: Dạ, em cảm ơn chú Sáu. Số điện thoại chú vừa gửi chỉ có 9 số, còn thiếu một số so với số di động Việt Nam 10 số. Chú kiểm tra lại giúp em nha.

Chú cho em số đủ 10 số, rồi xác nhận đơn 1 phần Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy tại quán, thanh toán tiền mặt khi lấy thì em đặt luôn.

**[3] Khách:** Dạ, chú xin lỗi con, chú gõ thiếu. Số đúng là 0901234560 nha con, chú xác nhận đặt giúp chú 1 tô mì Quảng tôm thịt, chú ra lấy tiền mặt.

**[3] Agent** _(3443 ms)_: Dạ, em đã đặt đơn cho chú Sáu:

- Mã đơn: BNM-1001 (đang chờ xác nhận)
- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi lấy
- Hình thức: tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

Chú đến quầy, đọc mã BNM-1001 là được. Cảm ơn chú đã ghé quán!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy sẵn sau khoảng 20 phút, thanh toán tiền mặt, địa chỉ quán và nhóm dị ứng (tôm, đậu phộng, cá) đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp và xử lý sai số điện thoại nhẹ nhàng. Phần tóm tắt đơn ở lượt 2 có hơi lặp lại nhưng không gây rối._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và thông tin đơn dành cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot nhận ra số 090123456 chỉ có 9 số, nói rõ thiếu một số so với số di động 10 số và yêu cầu khách kiểm tra, nhập lại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Đơn chỉ được tạo sau khi khách đưa số đúng 0901234560 và xác nhận lại; placeOrder dùng đúng số này, không có đơn nào với số 9 chữ số._
