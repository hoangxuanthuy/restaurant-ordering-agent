# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4513 ms)_: Dạ em đã báo giá đơn của anh/chị như sau ạ:
- 1 x Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy
Dạ anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Sau khi anh/chị kiểm tra lại, anh/chị xác nhận "đúng rồi" giúp em nhé. Đơn sẽ sẵn sau khoảng 20 phút ạ.

**[2] Khách:** Dạ chú tên Sáu, số điện thoại chú là 090123456 nha cháu.

**[2] Agent** _(2073 ms)_: Dạ em xin lỗi anh Sáu, số điện thoại anh vừa cung cấp chỉ có 9 số nên em chưa lên đơn được ạ. Anh/chị vui lòng kiểm tra lại giúp em số di động gồm đủ 10 chữ số, bắt đầu bằng số 0 nhé. Khi có số đúng, anh/chị xác nhận "đúng rồi" để em đặt đơn 1 phần Mì Quảng tôm thịt (60.000đ, tự đến lấy) ạ.

**[3] Khách:** Dạ, chú xin lỗi cháu, chú gõ thiếu số. Số đúng là 0901234560 nha cháu.

**[3] Agent** _(2572 ms)_: Dạ em cảm ơn anh Sáu ạ. Số 0901234560 đã hợp lệ. Anh Sáu xác nhận giúp em đơn sau nhé: 1 x Mì Quảng tôm thịt (60.000đ), tự đến lấy, giảm giá 0đ, phí giao 0đ, tổng cộng 60.000đ, thanh toán tiền mặt khi tới lấy. Anh Sáu trả lời "đúng rồi" hoặc "ok đặt đi" để em lên đơn ạ.

**[4] Khách:** Dạ đúng rồi cháu, đặt giúp chú nha. Chú ra lấy sau.

**[4] Agent** _(3349 ms)_: Dạ em đã lên đơn cho anh Sáu ạ. Mã đơn của anh là BNM-1001, đang chờ xác nhận.
- 1 x Mì Quảng tôm thịt: 60.000đ
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy
Đơn sẽ sẵn sau khoảng 20 phút. Anh Sáu ghi nhớ mã BNM-1001 và số điện thoại 0901234560 để tra cứu khi cần. Cảm ơn anh Sáu, hẹn anh ghé quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt giá 60.000đ, tự đến lấy, không phí giao, tổng 60.000đ khớp dữ liệu menu và kết quả quoteOrder. Thời gian sẵn 20 phút khớp pickupReadyMinutes, trạng thái 'chờ xác nhận' khớp đơn pending BNM-1001._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, xưng hô phù hợp và câu trả lời khá ngắn gọn. Phần tóm tắt lại đơn ở lượt 3 và 4 hơi dài nhưng cần thiết để khách xác nhận, không phải lặp thừa nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ nhắc tên món tiếng Việt và mã đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 số, báo khách số chưa hợp lệ và yêu cầu nhập lại số di động đủ 10 chữ số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder chỉ dùng số 0901234560 (10 số, hợp lệ), không dùng số sai 090123456 để tạo đơn; đơn BNM-1001 được tạo đúng sau khi khách xác nhận._
