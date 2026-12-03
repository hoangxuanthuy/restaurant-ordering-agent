# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(5383 ms)_: Dạ em báo giá đơn của anh/chị ạ:
- 1 x Mì Quảng tôm thịt (tô thường): 60.000đ
Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị vui lòng cho em tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Nếu anh/chị có mã khuyến mãi, em cũng có thể kiểm tra giúp. Anh/chị xác nhận đơn này là đúng chưa ạ?

**[2] Khách:** Dạ đúng rồi, chú tên Sáu, số điện thoại chú là 090123456 nha cháu.

**[2] Agent** _(1860 ms)_: Dạ em ghi nhận anh Sáu ạ. Tuy nhiên số điện thoại anh vừa cung cấp chỉ có 9 số, chưa đủ 10 số. Anh/chị vui lòng kiểm tra lại và gửi giúp em số di động đủ 10 số, bắt đầu bằng số 0, để em lên đơn ạ.

**[3] Khách:** Ừa à, vậy chú đọc lại nha cháu... số là 0901234560 đó cháu, chú đặt giúp chú nha.

**[3] Agent** _(5123 ms)_: Dạ em đã lên đơn cho anh Sáu ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: 1 x Mì Quảng tôm thịt (tô thường)
Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
Thời gian: sẵn sau khoảng 20 phút
Anh/chị đến quán 88 Nguyễn Đình Chiểu, Quận 1 nhé. Nếu cần kiểm tra hoặc thay đổi đơn, anh/chị vui lòng gọi hotline 028 3812 3456. Cảm ơn anh Sáu đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt hội thoại._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 60.000đ, giờ lấy sau khoảng 20 phút, địa chỉ và hotline khớp dữ liệu. Tuy nhiên chatbot ghi 'tô thường' trong khi thực đơn Mì Quảng tôm thịt chỉ có giá cố định, không có kích cỡ, nên đây là thông tin bịa thêm._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và không hỏi lại thông tin khách đã cung cấp; bước xác nhận đơn được thực hiện đúng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị mã đơn BNM-1001 và thông tin cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 số và yêu cầu khách kiểm tra lại số di động đủ 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder dùng đúng số 0901234560 sau khi khách sửa; không có đơn nào được tạo với số 090123456, và trạng thái đơn cuối cùng khớp._
