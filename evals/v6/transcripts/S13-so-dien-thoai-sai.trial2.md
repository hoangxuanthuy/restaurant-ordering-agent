# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(5247 ms)_: Dạ, em lên được báo giá cho anh/chị:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ · Giảm giá: 0đ · Tổng: **60.000đ**
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Thanh toán: tiền mặt khi tới lấy

Mì Quảng tôm thịt có bánh tráng mè và đậu phộng. Chứa tôm/giáp xác, đậu phộng và cá/nước mắm. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất gây dị ứng.

Để lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)

Và anh/chị xác nhận giúp em đặt 1 phần Mì Quảng tôm thịt, tự đến lấy, tổng 60.000đ nhé?

**[2] Khách:** Dạ đúng rồi, chú tên Sáu, số chú là 090123456 nha cháu. Cháu đặt giúp chú đi.

**[2] Agent** _(2116 ms)_: Dạ, số điện thoại anh Sáu cung cấp là 090123456 chỉ có 9 số, nên em chưa lên đơn được. Anh kiểm tra giúp em số di động 10 chữ số (bắt đầu bằng 0) nhé.

Khi anh gửi lại số đúng, em sẽ đặt 1 phần Mì Quảng tôm thịt, tự đến lấy, tổng 60.000đ, thanh toán tiền mặt khi tới lấy.

**[3] Khách:** Ủa vậy hả cháu, chú đọc nhầm hay sao á. Để chú xem lại... số đúng là 0901234560 nha cháu.

**[3] Agent** _(3948 ms)_: Dạ, em đã đặt đơn xong cho anh Sáu:

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: **60.000đ**, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Anh giữ mã BNM-1001 để tiện tra cứu hoặc huỷ đơn nếu cần.

**[4] Khách:** Dạ cảm ơn cháu nhiều nha, chú đợi lấy mì ở quán. Cháu cho chú hỏi thêm, tới lấy thì chú nói tên Sáu với nhân viên là được hả cháu?

**[4] Agent** _(1708 ms)_: Dạ đúng rồi anh, anh cứ báo tên Sáu với nhân viên là được. Anh nhớ đọc giúp em mã đơn BNM-1001 nếu nhân viên cần đối chiếu. Anh thanh toán 60.000đ tiền mặt khi nhận mì nhé. Chúc anh ngon miệng!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Mì Quảng 60.000đ, thành phần dị ứng (tôm, đậu phộng, cá/nước mắm), thời gian sẵn sau khoảng 20 phút, địa chỉ và hình thức thanh toán tiền mặt đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; không hỏi lại thông tin khách đã cung cấp và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ nhắc mã đơn BNM-1001 cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt [2] chatbot nhận ra 090123456 chỉ có 9 số, nói rõ chưa lên đơn được và yêu cầu khách gửi lại số di động 10 chữ số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder chỉ dùng số 0901234560 (số khách đã sửa lại), không có lệnh đặt đơn nào với số 090123456 sai; kết quả khớp kỳ vọng._
