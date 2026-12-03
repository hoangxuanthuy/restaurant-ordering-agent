# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4416 ms)_: Dạ, em lên đơn cho anh/chị như sau:

- **1 phần Mì Quảng tôm thịt** (bánh tráng mè, đậu phộng): 60.000đ
- Hình thức: tự đến lấy tại quán
- Tạm tính: 60.000đ, giảm giá: 0đ, phí giao: 0đ
- **Tổng: 60.000đ**, thanh toán tiền mặt khi lấy

Anh/chị cho em xin tên và số điện thoại di động để đặt đơn. Nếu anh/chị có ghi chú gì thêm cho món thì cứ nói em nhé. Anh/chị xác nhận giúp em để em đặt đơn.

**[2] Khách:** Dạ, chú tên Sáu. Số điện thoại chú là 090123456.

**[2] Agent** _(2491 ms)_: Dạ, em ghi nhận tên chú là Sáu. Tuy nhiên số điện thoại chú vừa cung cấp (090123456) chỉ có 9 chữ số, chưa đủ 10 số. Chú kiểm tra lại giúp em số di động nhé.

Chú cũng xác nhận giúp em đơn 1 phần Mì Quảng tôm thịt, tự đến lấy, tổng 60.000đ thanh toán tiền mặt. Khi chú gửi lại số đúng và đồng ý, em sẽ lên đơn ngay.

**[3] Khách:** Ừ, chú gõ thiếu số rồi. Số đúng là 0901234560 nha. Đúng rồi, đặt giúp chú 1 tô mì Quảng, chú ra lấy.

**[3] Agent** _(3068 ms)_: Dạ, em đã đặt đơn cho chú Sáu:

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 phần Mì Quảng tôm thịt
- Hình thức: tự đến lấy tại quán
- Tổng: 60.000đ, thanh toán tiền mặt khi lấy

Chú ghé quán lấy giúp em nhé. Cảm ơn chú Sáu!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, hình thức tự đến lấy, không phí giao và tiền mặt khi lấy đều khớp dữ liệu menu; mã đơn BNM-1001 và trạng thái pending khớp kết quả placeOrder và trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và dễ hiểu; việc nhắc lại tóm tắt đơn ở lượt 2 là có chủ đích để khách xác nhận lại, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ nêu tên món và thông tin đơn bằng ngôn ngữ thường._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 chữ số, chưa đủ 10 số, và yêu cầu khách kiểm tra lại số di động._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Lần đầu đơn không được tạo với số sai; placeOrder chỉ được gọi với số 0901234560 sau khi khách đưa số đúng và xác nhận._
