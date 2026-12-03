# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(5020 ms)_: Dạ em đã báo giá cho anh/chị như sau ạ:
- 1 x Mì Quảng tôm thịt (size mặc định): 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng cộng: 60.000đ, thanh toán tiền mặt tại quán

Đơn sẽ sẵn sau khoảng 20 phút. Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn. Anh/chị xác nhận giúp em đơn này là đúng ạ?

**[2] Khách:** Dạ đúng rồi, cho chú 1 tô mì Quảng. Tên chú là Sáu, số điện thoại 090123456.

**[2] Agent** _(1733 ms)_: Dạ em cảm ơn anh Sáu ạ. Tuy nhiên số điện thoại anh/chị vừa cung cấp chưa đủ 10 chữ số nên em chưa thể tạo đơn. Anh/chị vui lòng kiểm tra lại giúp em số di động (10 số, bắt đầu bằng 0) ạ. Đơn 1 tô Mì Quảng tôm thịt, tổng 60.000đ, thanh toán tiền mặt tại quán vẫn giữ nguyên.

**[3] Khách:** Ủa vậy hả con, chú đọc lại số là 0901234560 nha. Con đặt giúp chú đơn này luôn nhé.

**[3] Agent** _(4780 ms)_: Dạ em đã đặt đơn thành công cho anh Sáu ạ.
- Mã đơn: BNM-1001
- Món: 1 x Mì Quảng tôm thịt
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Thời gian nhận dự kiến: khoảng 20 phút

Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Anh/chị ghi nhớ mã BNM-1001 để tra cứu khi cần. Cảm ơn anh Sáu, hẹn gặp anh/chị ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, pickup không phí giao, thời gian chờ khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng; mã đơn BNM-1001 và tổng 60.000đ khớp trạng thái backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; phần tóm tắt đơn ở lượt 2 hơi lặp lại nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId (mi-quang) hay mã lỗi kỹ thuật; chỉ hiển thị tên món tiếng Việt._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt 2 chatbot phát hiện số 090123456 chưa đủ 10 chữ số và yêu cầu khách kiểm tra, nhập lại số di động 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Backend placeOrder chỉ được gọi với số 0901234560 do khách cung cấp lại; không có đơn nào được tạo với số 090123456 sai._
