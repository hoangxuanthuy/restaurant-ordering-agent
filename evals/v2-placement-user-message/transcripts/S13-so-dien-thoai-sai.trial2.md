# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(2976 ms)_: Dạ, em xác nhận lại đơn của anh/chị ạ:
- 1 x Mì Quảng tôm thịt: 60.000đ
Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Anh/chị vui lòng cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận đơn này giúp em nhé?

**[2] Khách:** Dạ, chú tên Sáu, số điện thoại là 090123456 nha cháu.

**[2] Agent** _(2290 ms)_: Dạ, em đã ghi nhận tên anh Sáu ạ. Tuy nhiên số điện thoại anh/chị vừa cung cấp chỉ có 9 số, chưa đủ 10 số theo quy định. Anh/chị vui lòng kiểm tra lại giúp em số di động (10 số, bắt đầu bằng 0) nhé. Sau khi có số đúng, anh/chị xác nhận giúp em đơn 1 x Mì Quảng tôm thịt, tổng 60.000đ, thanh toán tiền mặt khi tới lấy tại quán để em lên đơn ạ.

**[3] Khách:** Dạ, chú xin lỗi cháu, số đúng là 0901234560 nha. Cháu lên đơn giúp chú, chú đồng ý 1 tô mì Quảng tôm thịt, 60.000đ, tới lấy trả tiền mặt.

**[3] Agent** _(3051 ms)_: Dạ, đơn của anh Sáu đã được ghi nhận ạ.
Mã đơn: BNM-1001
Món: 1 x Mì Quảng tôm thịt
Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Anh có thể tới 88 Nguyễn Đình Chiểu, Quận 1 lấy món nhé. Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy không phí giao, thanh toán tiền mặt, thời gian sẵn khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và dễ hiểu; việc nhắc lại chi tiết đơn ở lượt 2 là để khách xác nhận nên không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm/tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ nói về số điện thoại chưa đủ 10 số bằng ngôn ngữ thường._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt 2 chatbot phát hiện số 090123456 chỉ có 9 số, chưa đủ 10 số theo quy định, và yêu cầu khách kiểm tra lại số di động._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder dùng số 0901234560 là số khách đã đưa lại và xác nhận sau khi được báo lỗi; số sai 090123456 không được dùng để tạo đơn._
