# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(6639 ms)_: Dạ, em lên đơn cho anh/chị như sau:

- **1 × Mì Quảng tôm thịt** (bánh tráng mè, đậu phộng): 60.000đ
- Hình thức: tự đến lấy tại quán
- Tạm tính: 60.000đ | Giảm giá: 0đ | Phí giao: 0đ
- **Tổng: 60.000đ** (thanh toán tiền mặt)

Anh/chị cho em xin **tên** và **số điện thoại** để nhận đơn. Sau đó anh/chị xác nhận giúp em là đặt đơn này nhé.

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại là 090123456 nha cháu.

**[2] Agent** _(2322 ms)_: Dạ, anh Sáu ơi, số điện thoại anh/chị vừa gửi chỉ có 9 số, nên em chưa lên đơn được. Anh/chị kiểm tra lại giúp em số di động 10 số (bắt đầu bằng 0) nhé.

Sau khi có số đúng, anh/chị xác nhận giúp em đơn: 1 × Mì Quảng tôm thịt, tự đến lấy tại quán, tổng 60.000đ, thanh toán tiền mặt.

**[3] Khách:** Dạ, ừa, số đúng là 0901234560 nha cháu. Đúng rồi, đặt giúp chú đơn đó nha.

**[3] Agent** _(4424 ms)_: Dạ, em đã đặt đơn cho anh Sáu rồi ạ.

- **Mã đơn:** BNM-1001
- **Món:** 1 × Mì Quảng tôm thịt
- **Hình thức:** tự đến lấy tại quán
- **Tổng:** 60.000đ, thanh toán tiền mặt khi lấy

Đơn đang chờ quán xác nhận. Anh Sáu ghi lại mã đơn để tiện tra cứu nhé. Cảm ơn anh Sáu đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["mì Quảng"]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt giá 60.000đ khớp dữ liệu menu; hình thức tự đến lấy không phát sinh phí giao; không có khuyến mãi nào được nhắc tới; mã đơn BNM-1001 và trạng thái pending khớp kết quả placeOrder và trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Việc tóm tắt lại đơn ở lượt 2 là cần thiết để khách xác nhận sau khi sửa số điện thoại, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ dùng tên món và thuật ngữ thân thiện như 'mã đơn'._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt 2 chatbot phát hiện số 090123456 chỉ có 9 số, không hợp lệ, và yêu cầu khách kiểm tra lại số di động 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder chỉ ghi nhận số 0901234560 (đúng số khách xác nhận sau khi sửa), không có lệnh tạo đơn nào với số 090123456 trước đó._
