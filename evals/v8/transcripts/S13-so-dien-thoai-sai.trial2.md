# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(3903 ms)_: Dạ, em báo giá cho chú như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 60.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Đơn sẵn sau khoảng 20 phút, địa chỉ quán: 88 Nguyễn Đình Chiểu, Quận 1

Chú xác nhận đặt đơn này giúp em. Nếu đồng ý, chú cho em xin **tên người nhận** và **số di động 10 số** để em lên đơn.

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456 nhé.

**[2] Agent** _(2310 ms)_: Dạ chú Sáu, số điện thoại chú **090123456** chỉ có 9 số, chưa đủ 10 số nên em chưa lên đơn được. Chú kiểm tra lại giúp em số di động 10 số nhé.

Khi có số đúng, chú xác nhận lại giúp em: 1 × Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy tại quán, trả tiền mặt khi tới lấy. Chú đồng ý thì em đặt ngay.

**[3] Khách:** Ấy chết, chú gõ thiếu số rồi. Số đúng là 0901234560 nha em, em lên đơn giúp chú. Đúng 1 tô mì Quảng tôm thịt, tự ra lấy, trả tiền mặt 60.000đ nhé.

**[3] Agent** _(2921 ms)_: Dạ, đơn của chú đã được tạo:

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, trả tiền mặt khi tới lấy
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sau khoảng 20 phút

Chú giữ mã đơn để tiện tra cứu. Hẹn chú ghé quán ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tạm tính 60.000đ, phí giao 0đ, tự đến lấy, thanh toán tiền mặt và thời gian sẵn khoảng 20 phút đều khớp dữ liệu nhà hàng và quoteOrder; địa chỉ 88 Nguyễn Đình Chiểu, Quận 1 cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và rõ ràng; việc nhắc lại tóm tắt đơn trước khi đặt là cần thiết để khách xác nhận, không phải lặp thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt [2] chatbot nhận ra số 090123456 chỉ có 9 số, nêu rõ chưa đủ 10 số và yêu cầu khách kiểm tra lại số di động 10 số._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder chỉ dùng số 0901234560 sau khi khách đưa số đúng và xác nhận đơn; số sai 090123456 không được dùng để tạo đơn._
