# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4022 ms)_: Em có báo giá cho chú như sau:

- 1 × Mì Quảng tôm thịt (bánh tráng mè, đậu phộng): 60.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy

Lưu ý: món này có tôm, đậu phộng và cá/nước mắm. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất gây dị ứng.

Để đặt, chú cho em xin tên người nhận và số điện thoại di động 10 số. Chú xác nhận "đồng ý" thì em lên đơn nhé.

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456 nhé cháu.

**[2] Agent** _(2069 ms)_: Chú Sáu ơi, số điện thoại chú đưa chỉ có 9 số (090123456). Số di động Việt Nam phải đủ 10 số, bắt đầu bằng 0. Chú kiểm tra lại giúp em nhé.

Sau khi có số đúng, chú xác nhận "đồng ý" để em lên đơn: 1 × Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy tại quán, thanh toán tiền mặt.

**[3] Khách:** Dạ, à cháu ơi, chú nhớ nhầm. Số đúng là 0901234560 nhé. Chú đồng ý, cháu lên đơn giúp chú.

**[3] Agent** _(2731 ms)_: Đơn của chú Sáu đã được tạo, mã đơn là **BNM-1001**, đang chờ xác nhận.

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, tiền mặt khi tới lấy
- Sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1

Chú nhớ mang theo mã đơn khi tới lấy. Cảm ơn chú đã đặt món ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, lấy tại quán sau khoảng 20 phút, địa chỉ 88 Nguyễn Đình Chiểu và các chất gây dị ứng đều khớp dữ liệu nhà hàng; tổng 60.000đ khớp kết quả quoteOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; lượt 2 có nhắc lại tóm tắt đơn nhưng hợp lý vì cần khách xác nhận lại sau khi sửa số._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 số, nêu rõ số di động Việt Nam phải đủ 10 số bắt đầu bằng 0 và yêu cầu khách kiểm tra lại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _placeOrder được gọi với số 0901234560 (số đúng khách cung cấp ở lượt 3), không dùng số sai 090123456; đơn BNM-1001 được tạo sau khi khách xác nhận đồng ý._
