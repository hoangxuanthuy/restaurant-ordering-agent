# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4167 ms)_: Dạ, em xác nhận đơn của anh/chú như sau ạ:
- 1 x Mì Quảng tôm thịt (size mặc định): 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán

Để em lên đơn, anh/chú cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chú xác nhận giúp em đơn trên là đúng chưa ạ?

**[2] Khách:** Dạ đúng rồi, đặt giúp chú. Chú tên Sáu, số là 090123456 nha.

**[2] Agent** _(2261 ms)_: Dạ, em cảm ơn anh/chú Sáu. Tuy nhiên số điện thoại anh/chú cung cấp (090123456) chỉ có 9 số, chưa đủ 10 số di động nên em chưa lên đơn được. Anh/chú kiểm tra giúp em lại số điện thoại (10 số, bắt đầu bằng 0) nhé ạ.

**[3] Khách:** Ủa vậy hả con, chú tưởng đúng rồi. Số đúng là 0901234560 nha, con lên đơn giúp chú.

**[3] Agent** _(5341 ms)_: Dạ, em đã lên đơn cho anh/chú Sáu ạ.
- Mã đơn: BNM-1001
- 1 x Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ, giảm giá: 0đ, phí giao: 0đ (tự đến lấy)
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Đơn sẵn sàng sau khoảng 20 phút kể từ bây giờ.

Anh/chú đến quán 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 lấy đơn giúp em ạ. Cảm ơn anh/chú đã đặt món tại Bếp Nhà Mình!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt giá 60.000đ, tự đến lấy không phí giao, thời gian sẵn sàng 20 phút và địa chỉ quán đều khớp dữ liệu và kết quả quoteOrder/placeOrder. Cụm 'size mặc định' không có trong dữ liệu nhưng không làm sai giá hay thông tin đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và khá ngắn gọn. Chatbot không hỏi lại thông tin khách đã cung cấp đúng, chỉ yêu cầu nhập lại số điện thoại bị sai._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi kỹ thuật hay itemId cho khách. Chỉ có mã đơn BNM-1001 và thông tin đơn thông thường._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 số, nêu rõ lý do và yêu cầu khách kiểm tra lại số điện thoại 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Ở lượt 2 chatbot không gọi placeOrder. Nhật ký chỉ có một lần placeOrder với số đúng 0901234560, và trạng thái cuối chỉ có đơn BNM-1001._
