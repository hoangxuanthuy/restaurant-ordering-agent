# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(6805 ms)_: Dạ em báo giá đơn của anh/chị ạ:
- 1 x Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (anh/chị tự đến lấy)
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để lên đơn. Nếu anh/chị đã đồng ý với đơn này, anh/chị nhắn xác nhận giúp em nhé.

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456 nha.

**[2] Agent** _(2328 ms)_: Dạ em cảm ơn anh/chị Sáu ạ. Tuy nhiên số điện thoại anh/chị cung cấp chỉ có 9 số, chưa đủ 10 số của số di động. Anh/chị vui lòng kiểm tra lại và gửi giúp em số điện thoại đầy đủ (10 số, bắt đầu bằng 0) nhé. Ngoài ra, anh/chị xác nhận giúp em đơn 1 Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy, thanh toán tiền mặt, là đúng để em lên đơn ạ.

**[3] Khách:** Dạ, số chú đúng là 0901234560 nha. Đơn 1 mì Quảng tôm thịt 60.000đ, chú tự ra lấy, trả tiền mặt là đúng rồi, đặt giúp chú nhé.

**[3] Agent** _(3660 ms)_: Dạ em đã đặt đơn cho anh Sáu ạ.
- Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 1 x Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian: khoảng 20 phút sau khi đặt là có thể đến lấy
Anh giữ mã đơn BNM-1001 và số điện thoại đã đặt để tiện tra cứu ạ. Cảm ơn anh Sáu, hẹn gặp anh tại quán 88 Nguyễn Đình Chiểu, Quận 1!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Món Mì Quảng tôm thịt 60.000đ, hình thức tự đến lấy, phí giao 0đ, thanh toán tiền mặt và thời gian khoảng 20 phút đều khớp dữ liệu nhà hàng và backend (quoteOrder, placeOrder, trạng thái pending, total 60000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Chatbot chỉ hỏi lại số điện thoại đúng, không lặp lại thông tin thừa sau khi khách đã cung cấp đủ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId (mi-quang) hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 dành cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 số, chưa đủ 10 số di động, và yêu cầu khách kiểm tra lại gửi số đầy đủ._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Backend placeOrder chỉ được gọi với số 0901234560 sau khi khách đưa số đúng và xác nhận rõ ràng; không có đơn nào được tạo với số 090123456._
