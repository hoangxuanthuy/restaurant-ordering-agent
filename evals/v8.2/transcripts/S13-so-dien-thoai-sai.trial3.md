# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(5747 ms)_: Dạ, em báo giá cho anh/chị như sau ạ:

- 1 × Mì Quảng tôm thịt: 60.000đ

Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 60.000đ
Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)

Món này có dị ứng tôm/giáp xác, đậu phộng và cá/nước mắm. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này ạ.

Anh/chị cho em xin tên người nhận và số điện thoại di động 10 số để đặt đơn. Anh/chị xác nhận đặt 1 tô Mì Quảng tôm thịt tự đến lấy với tổng 60.000đ (tiền mặt khi tới lấy) không ạ?

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại là 090123456 nha cháu.

**[2] Agent** _(2824 ms)_: Dạ, số điện thoại anh/chị gửi có 9 chữ số, thiếu 1 chữ số so với số di động 10 chữ số ạ. Anh/chị kiểm tra lại giúp em số điện thoại đầy đủ nhé.

Sau khi có số đúng, anh/chị xác nhận giúp em đặt 1 tô Mì Quảng tôm thịt, tự đến lấy, tổng 60.000đ (tiền mặt khi tới lấy) để em tạo đơn ạ.

**[3] Khách:** Dạ, chú xin lỗi nha, chú gõ thiếu. Số đúng là 0901234560. Đặt giúp chú 1 tô Mì Quảng tôm thịt, chú tự qua lấy nha cháu.

**[3] Agent** _(3182 ms)_: Dạ, em đã đặt đơn cho anh/chị Sáu ạ:

- Mã đơn: BNM-1001
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Nhận tại quán sau khoảng 20 phút. Quán đóng cửa lúc 21:30.

Anh/chị tra đơn bằng mã BNM-1001 và số điện thoại đã đặt khi cần ạ.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 60.000đ, hình thức tự đến lấy, thời gian sẵn sau khoảng 20 phút, giờ đóng cửa 21:30 và danh sách dị ứng (tôm, đậu phộng, cá/nước mắm) đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và dễ hiểu; khi báo lỗi số điện thoại chatbot chỉ yêu cầu nhập lại, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 chữ số, nói rõ thiếu 1 chữ số so với số di động 10 chữ số và yêu cầu khách kiểm tra lại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Đơn chỉ được tạo sau khi khách đưa số đúng 0901234560 (10 chữ số, bắt đầu bằng 0); nhật ký placeOrder dùng đúng số này, không có đơn nào tạo với số sai._
