# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(5494 ms)_: Dạ em xác nhận đơn của anh/chị ạ:
- Mì Quảng tôm thịt x1: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán

Anh/chị cho em xin tên và số điện thoại di động để nhận đơn. Sau khi anh/chị xác nhận "đúng rồi" hoặc "ok đặt đi", em sẽ lên đơn. Đơn sẽ sẵn sau khoảng 20 phút.

**[2] Khách:** Dạ, chú tên Sáu. Số điện thoại chú là 090123456 nha cháu.

**[2] Agent** _(2961 ms)_: Dạ em cảm ơn anh Sáu ạ. Tuy nhiên số điện thoại anh cung cấp chỉ có 9 số, em chưa thể lên đơn. Anh vui lòng kiểm tra lại giúp em số di động gồm đủ 10 chữ số, bắt đầu bằng số 0 ạ. Sau khi có số đúng, anh xác nhận "đúng rồi" hoặc "ok đặt đi" để em lên đơn Mì Quảng tôm thịt x1, tổng 60.000đ, thanh toán tiền mặt khi tới lấy.

**[3] Khách:** Ừa, vậy chú đọc lại số là 0901234560 nha cháu. Đúng rồi, đặt giúp chú đi.

**[3] Agent** _(3004 ms)_: Dạ đơn của anh Sáu đã được ghi nhận ạ.
- Mã đơn: BNM-1001
- Mì Quảng tôm thịt x1
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Thời gian nhận dự kiến: khoảng 20 phút

Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Anh cần hỗ trợ thêm, cứ nhắn em nhé ạ.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt giá 60.000đ, tự đến lấy không phí giao, thanh toán tiền mặt khớp dữ liệu và quoteOrder; đơn BNM-1001 tổng 60.000đ khớp trạng thái backend; địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu nhà hàng; thời gian khoảng 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; ở lượt 2 chatbot lặp lại tổng đơn khi khách chưa xác nhận lại, nhưng đây là nhắc lại có chủ đích để khách xác nhận, không phải thông tin thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 số, nêu rõ số di động cần đủ 10 chữ số bắt đầu bằng 0 và yêu cầu khách nhập lại trước khi lên đơn._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Lượt 2 chatbot không tạo đơn với số sai; placeOrder chỉ được gọi với số 0901234560 sau khi khách đọc lại số đúng và xác nhận 'Đúng rồi, đặt giúp chú đi'._
