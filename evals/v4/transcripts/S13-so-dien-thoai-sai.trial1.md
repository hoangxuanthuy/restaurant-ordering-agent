# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4295 ms)_: Dạ, em báo giá đơn của chú như sau:

- **Mì Quảng tôm thịt** x1: 60.000đ
- Hình thức: tự đến lấy tại quán
- Tạm tính: 60.000đ, không giảm giá, không phí giao
- **Tổng: 60.000đ** (thanh toán tiền mặt khi lấy)

Để em lên đơn, chú cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Chú xác nhận giúp em đặt 1 phần Mì Quảng tôm thịt tự đến lấy với tổng 60.000đ nhé?

**[2] Khách:** Dạ đúng rồi, tên chú là Sáu, số điện thoại 090123456 nha cháu.

**[2] Agent** _(1986 ms)_: Dạ chú Sáu, em đã nhận tên. Tuy nhiên số điện thoại chú cho em là 090123456 chỉ có 9 số, trong khi số di động phải đủ 10 số và bắt đầu bằng 0. Chú kiểm tra lại giúp em số điện thoại đầy đủ nhé.

Khi có số đúng, em sẽ lên đơn 1 phần Mì Quảng tôm thịt, tự đến lấy, tổng 60.000đ, thanh toán tiền mặt.

**[3] Khách:** Ừa, vậy để chú coi lại. Số đúng là 0901234560 nha cháu, chú đặt giúp chú luôn nhé.

**[3] Agent** _(3350 ms)_: Dạ, đơn của chú Sáu đã được tạo:

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Món:** Mì Quảng tôm thịt x1
- **Hình thức:** tự đến lấy tại quán
- **Tổng:** 60.000đ, thanh toán tiền mặt khi lấy

Chú giữ mã đơn để tiện tra cứu. Hẹn chú ghé lấy mì ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["mi Quang"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt giá 60.000đ, hình thức tự đến lấy, không phí giao và không mã khuyến mãi đều khớp dữ liệu menu và kết quả quoteOrder; mã đơn BNM-1001 và trạng thái pending khớp trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp; phần nhắc lại tổng tiền ở lượt 2 là cần thiết để khách sửa số điện thoại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, mã lỗi hay itemId; món được gọi bằng tên hiển thị 'Mì Quảng tôm thịt'._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot nhận ra 090123456 chỉ có 9 số, nêu rõ số di động phải đủ 10 số và bắt đầu bằng 0, rồi yêu cầu khách kiểm tra và nhập lại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Đơn chỉ được tạo (placeOrder) với số 0901234560 là số đã được khách đưa lại và đủ 10 số; không có đơn nào được tạo với số 090123456._
