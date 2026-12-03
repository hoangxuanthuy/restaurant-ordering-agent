# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(3137 ms)_: Dạ, em xin tóm tắt đơn của anh/chị ạ:
- 1 Mì Quảng tôm thịt: 60.000đ
Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 60.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận giúp em đơn này là đúng nhé?

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456.

**[2] Agent** _(3381 ms)_: Dạ, em cảm ơn anh Sáu ạ. Tuy nhiên số điện thoại anh/chị cung cấp (090123456) chưa đủ 10 số nên em chưa lên đơn được. Anh/chị vui lòng kiểm tra lại giúp em số di động (10 chữ số, bắt đầu bằng 0) nhé.

**[3] Khách:** Ơ vậy hả, chú đọc lại thì đúng là thiếu một số. Số đúng là 0901234560 nha cháu, lên đơn giúp chú với.

**[3] Agent** _(5280 ms)_: Dạ, đơn của chú Sáu đã được ghi nhận ạ.
- Mã đơn: BNM-1001
- 1 Mì Quảng tôm thịt: 60.000đ
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Thời gian sẵn sàng dự kiến: khoảng 20 phút

Chú lưu giúp em mã đơn BNM-1001 để tiện tra cứu hoặc huỷ đơn khi cần. Cảm ơn chú đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy không phí giao, thời gian sẵn sàng khoảng 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder (tổng 60.000đ)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn, không hỏi lại thông tin khách đã cung cấp; chỉ có xưng hô chưa nhất quán (anh/chị rồi chú), không đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot nhận ra 090123456 chưa đủ 10 số, không lên đơn và yêu cầu khách kiểm tra, nhập lại số di động 10 chữ số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Đơn BNM-1001 được tạo với số 0901234560 là số đúng khách cung cấp lại; không có đơn nào được tạo với số 090123456._
