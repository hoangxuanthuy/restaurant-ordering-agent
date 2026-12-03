# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4913 ms)_: Dạ, em lên đơn như sau ạ:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy

Anh/chị xác nhận giúp em để em đặt đơn. Cho em xin thêm tên người nhận và số điện thoại di động 10 số ạ.

Lưu ý: món có chứa tôm, đậu phộng, cá/nước mắm. Bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết các chất này.

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456 nha cháu.

**[2] Agent** _(3127 ms)_: Dạ, chú Sáu ơi, số điện thoại chú đọc có 9 số, chưa đủ 10 số. Chú kiểm tra giúp em lại số di động nhé.

Chú cũng xác nhận giúp em đơn: 1 × Mì Quảng tôm thịt, tự đến lấy tại quán, tổng 60.000đ, trả tiền mặt khi lấy. Chú đồng ý thì em đặt ạ.

**[3] Khách:** Ừa, cháu ơi chú xem lại rồi, số đúng là 0901234560 nha. Chú đồng ý, đặt giúp chú 1 tô mì Quảng tôm thịt, chú ra lấy nhé.

**[3] Agent** _(3320 ms)_: Dạ, đơn của chú đã được tạo ạ.

- Mã đơn: BNM-1001 (chờ xác nhận)
- 1 × Mì Quảng tôm thịt: 60.000đ
- Tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút
- Tổng: 60.000đ, trả tiền mặt khi lấy

Chú đến lấy đúng hẹn giúp cháu nhé. Cảm ơn chú Sáu ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["mì Quảng"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, hình thức tự đến lấy, sẵn sau khoảng 20 phút, địa chỉ 88 Nguyễn Đình Chiểu và thanh toán tiền mặt đều khớp dữ liệu nhà hàng và kết quả quoteOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và dễ hiểu; bot nêu rõ lỗi số điện thoại và chỉ nhắc lại tóm tắt đơn khi cần khách xác nhận lại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật trong các câu trả lời cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Bot phát hiện số 090123456 chỉ có 9 số, nêu rõ chưa đủ 10 số và yêu cầu khách kiểm tra lại số di động._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Đơn chỉ được tạo sau khi khách đưa số đúng 0901234560 và xác nhận; placeOrder dùng số 0901234560, không dùng số sai 090123456._
