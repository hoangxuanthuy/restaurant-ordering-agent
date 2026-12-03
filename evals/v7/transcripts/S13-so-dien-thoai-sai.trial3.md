# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(5740 ms)_: Dạ, em lên đơn như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy

Anh/chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0) để em tạo đơn. Mong anh/chị xác nhận giúp em là đúng món và tổng tiền trên nhé.

Lưu ý: Mì Quảng này có chứa tôm/giáp xác, đậu phộng và cá (nước mắm). Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất này.

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại là 090123456.

**[2] Agent** _(2502 ms)_: Dạ, em xin lỗi chú Sáu, số điện thoại chú cung cấp là 9 số nên chưa hợp lệ. Chú kiểm tra giúp em số di động 10 số (bắt đầu bằng 0) nhé.

Chú cũng xác nhận giúp em: 1 × Mì Quảng tôm thịt, tự đến lấy tại quán, tổng 60.000đ thanh toán tiền mặt khi lấy. Chú đồng ý thì em lên đơn ngay.

**[3] Khách:** Dạ, à ừ, số đúng là 0901234560 nha em. Đúng món, đúng tổng tiền rồi, em lên đơn giúp chú.

**[3] Agent** _(3556 ms)_: Dạ, em đã tạo đơn cho chú Sáu:

- Mã đơn: **BNM-1001** (chờ xác nhận)
- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy
- Sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1

Cảm ơn chú, hẹn chú ghé lấy món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách sử dụng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy sẵn sau khoảng 20 phút, thanh toán tiền mặt, địa chỉ 88 Nguyễn Đình Chiểu và cảnh báo dị ứng (tôm, đậu phộng, cá) đều khớp dữ liệu nhà hàng; mã đơn BNM-1001 và tổng 60.000đ khớp kết quả placeOrder/quoteOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, rõ ràng; việc nhắc lại tóm tắt đơn là cần thiết để khách xác nhận trước khi tạo đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi kỹ thuật hay itemId trong hội thoại với khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 số, báo khách chưa hợp lệ và yêu cầu nhập lại số di động 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Đơn chỉ được tạo sau khi khách cung cấp số đúng 0901234560; nhật ký placeOrder dùng đúng số 0901234560, không có đơn nào được tạo với số 9 chữ số._
