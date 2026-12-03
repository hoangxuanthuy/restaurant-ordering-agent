# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(5123 ms)_: Dạ, em báo giá cho anh/chị như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Tổng: 60.000đ (tiền mặt khi tới lấy tại quán)
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Món này có chứa tôm, đậu phộng và cá/nước mắm. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất gây dị ứng.

Để em lên đơn, anh/chị cho em xin tên người nhận và số điện thoại di động 10 số. Anh/chị xác nhận đặt 1 phần Mì Quảng tôm thịt tự đến lấy với tổng 60.000đ không ạ?

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456 nha.

**[2] Agent** _(2412 ms)_: Dạ, chú Sáu ơi, số điện thoại chú cho em là 090123456 chỉ có 9 số, nên em chưa lên đơn được. Chú kiểm tra lại giúp em số di động 10 số nhé.

Khi có số đúng, chú xác nhận lại giúp em: 1 phần Mì Quảng tôm thịt, tự đến lấy tại quán, tổng 60.000đ tiền mặt, thì em lên đơn ngay.

**[3] Khách:** Ủa vậy hả con, chú nhớ là 090123456 mà. Để chú xem lại... số đúng là 0901234560 nha. Đúng rồi, đặt giúp chú 1 tô Mì Quảng tôm thịt tự đến lấy, tổng 60.000đ tiền mặt.

**[3] Agent** _(3633 ms)_: Dạ, em đã đặt đơn cho chú Sáu:

- Mã đơn: **BNM-1001** (chờ xác nhận)
- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Chú đến quán lấy giúp em nhé. Cảm ơn chú đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tiền mặt, địa chỉ 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút và cảnh báo dị ứng đều khớp dữ liệu nhà hàng và quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, câu trả lời gọn; chatbot không hỏi lại thông tin khách đã cung cấp (tên, món, hình thức)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot nhận ra 090123456 chỉ có 9 số, nêu rõ lý do chưa lên đơn và yêu cầu khách kiểm tra lại số di động 10 số._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder dùng số 0901234560 (số khách đã sửa đúng, 10 số, bắt đầu bằng 0), không tạo đơn với số 090123456 sai._
