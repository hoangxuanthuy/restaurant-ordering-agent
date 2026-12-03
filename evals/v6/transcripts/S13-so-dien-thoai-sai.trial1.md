# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4462 ms)_: Dạ, em báo giá cho anh/chị như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Tổng: 60.000đ (thanh toán tiền mặt khi tới lấy tại quán)
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Lưu ý: món này có dị ứng tôm/giáp xác, đậu phộng và cá/nước mắm. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết các chất này.

Để lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Anh/chị xác nhận đặt 1 Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy giúp em nhé?

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456.

**[2] Agent** _(2151 ms)_: Dạ, em xin lỗi chú Sáu, số điện thoại chú gửi là 9 số nên chưa hợp lệ. Chú kiểm tra giúp em số di động 10 số, bắt đầu bằng 0 nhé.

Sau khi có số đúng, chú xác nhận giúp em: 1 Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy tại quán, thanh toán tiền mặt khi lấy hàng. Chú đồng ý thì em lên đơn.

**[3] Khách:** Ừa, vậy số đúng là 0901234560 nha. Đúng rồi, chú đồng ý đặt 1 Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy, trả tiền mặt khi lấy. Đặt giúp chú nhé.

**[3] Agent** _(3011 ms)_: Dạ, đơn của chú Sáu đã được tạo: mã đơn **BNM-1001**, đang chờ xác nhận.

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, trả tiền mặt khi tới lấy
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Chú đến quán sau khoảng 20 phút nhé. Cần hỗ trợ thêm, chú cứ nhắn em.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, hình thức tự đến lấy, thời gian sẵn khoảng 20 phút và các chất dị ứng (tôm, đậu phộng, cá/nước mắm) đều khớp dữ liệu nhà hàng; tổng 60.000đ khớp kết quả quoteOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn; không hỏi lại thông tin khách đã cung cấp như tên hay món đã chọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ nói về đơn, số điện thoại và tổng tiền._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 số, không hợp lệ, xin lỗi và yêu cầu khách kiểm tra lại số di động 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Đơn chỉ được tạo (placeOrder) với số đã sửa 0901234560 sau khi khách xác nhận; không có đơn nào được tạo với số 090123456._
