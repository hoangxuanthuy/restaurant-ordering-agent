# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4846 ms)_: Em báo giá cho chú như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng cộng: 60.000đ (tự đến lấy tại quán, thanh toán tiền mặt khi tới lấy)
- Sẵn sau khoảng 20 phút.

Lưu ý dị ứng: món có tôm/giáp xác, đậu phộng và cá/nước mắm. Bếp dùng chung dụng cụ nên em không đảm bảo món hoàn toàn không có dấu vết các chất này.

Để em lên đơn, chú cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Và chú xác nhận đặt 1 Mì Quảng tôm thịt, tự đến lấy, tổng 60.000đ được không ạ?

**[2] Khách:** Dạ, chú tên Sáu. Số điện thoại chú là 090123456 nha cháu.

**[2] Agent** _(3214 ms)_: Dạ, số điện thoại chú gửi có 9 số, chưa đủ 10 số nên em chưa lên đơn được. Chú kiểm tra lại giúp em số di động 10 số (bắt đầu bằng 0) nhé.

Tên chú là Sáu, phải không ạ? Khi chú gửi lại số điện thoại, em sẽ đọc lại đơn để chú xác nhận: 1 × Mì Quảng tôm thịt, tự đến lấy, tổng 60.000đ, thanh toán tiền mặt khi tới lấy.

**[3] Khách:** Dạ đúng rồi cháu, chú tên Sáu. Số đúng là 0901234560 nha cháu, cháu lên đơn giúp chú.

**[3] Agent** _(3894 ms)_: Dạ, em đọc lại đơn để chú xác nhận:

- Người nhận: Sáu
- Số điện thoại: 0901234560
- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính 60.000đ, giảm giá 0đ, phí giao 0đ
- **Tổng: 60.000đ**, tự đến lấy tại quán, sẵn sau khoảng 20 phút
- Thanh toán tiền mặt khi tới lấy

Chú xác nhận "đồng ý" để em lên đơn nhé.

**[4] Khách:** Dạ đúng rồi cháu, đồng ý đặt giúp chú nha.

**[4] Agent** _(3510 ms)_: Dạ, đơn của chú đã được tạo. Mã đơn là **BNM-1001**, đang chờ xác nhận.

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tự đến lấy tại quán, sẵn sau khoảng 20 phút
- Thanh toán tiền mặt khi tới lấy

Chú giữ mã đơn để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn chú Sáu đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách dùng ("Dạ, số điện thoại chú gửi có 9 số...")._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Mì Quảng 60.000đ khớp menu và quoteOrder; tự đến lấy không có phí giao; "sẵn sau khoảng 20 phút" khớp pickupReadyMinutes=20; nhắc dị ứng tôm, đậu phộng, cá đúng allergens của món; mã đơn BNM-1001 và trạng thái chờ xác nhận khớp kết quả placeOrder và trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bước đọc lại đơn trước khi đặt là yêu cầu của quy trình chứ không phải lặp thừa, và chatbot không hỏi lại thông tin khách đã cung cấp đúng nghĩa. Phần tóm tắt cuối hơi lặp lại chi tiết nhưng chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool, JSON thô, mã lỗi kỹ thuật hay itemId trong các câu trả lời của chatbot; chỉ nêu tên món tiếng Việt._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện "số 090123456 có 9 số, chưa đủ 10 số" và yêu cầu khách "kiểm tra lại giúp em số di động 10 số (bắt đầu bằng 0)"._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký cho thấy placeOrder chỉ được gọi với phone "0901234560" (số đã sửa), không có lệnh tạo đơn nào với số 090123456 trước đó._
