# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4721 ms)_: Dạ, em có món Mì Quảng tôm thịt (60.000đ/phần). Anh/chị xem lại đơn:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Anh/chị xác nhận đơn trên giúp em nhé?

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456.

**[2] Agent** _(2541 ms)_: Dạ, chú Sáu ơi, số điện thoại chú cung cấp là 090123456 nhưng chỉ có 9 số. Chú kiểm tra lại giúp em số di động 10 số (bắt đầu bằng 0) nhé.

Sau khi có số đúng, chú xác nhận giúp em: đặt 1 × Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy tại quán, thanh toán tiền mặt khi lấy hàng. Chú đồng ý thì em đặt đơn ngay.

**[3] Khách:** Ừ, số 0901234560 đó chú, con chú kiểm tra lại giúp. Đúng rồi, đặt giúp chú 1 tô mì Quảng nhé, chú ra lấy.

**[3] Agent** _(4055 ms)_: Dạ, đơn của chú Sáu đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi lấy hàng
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, khoảng 20 phút nữa

Chú ghé quán lấy giúp em nhé!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy tại 88 Nguyễn Đình Chiểu, khoảng 20 phút và thanh toán tiền mặt đều khớp dữ liệu nhà hàng và kết quả quoteOrder (tạm tính = tổng 60.000đ, không có khuyến mãi)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; việc nhắc lại tóm tắt đơn ở lượt 2 là bước xác nhận cần thiết chứ không phải thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi kỹ thuật hay itemId trong các câu trả lời cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 số, nêu rõ lỗi và yêu cầu khách kiểm tra lại số di động 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder dùng số đã sửa 0901234560, không dùng số sai 090123456; đơn BNM-1001 được tạo sau khi khách xác nhận rõ ràng ở lượt 3._
