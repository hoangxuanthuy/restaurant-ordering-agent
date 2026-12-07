# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(7190 ms)_: Dạ còn ạ, quán đang nhận đơn đến 21:00 và em báo giá cho anh/chị như sau:

- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 68.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 68.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Anh/chị cho em xin tên người nhận và số di động (10 chữ số, bắt đầu bằng 0) để đặt đơn. Nếu đúng với báo giá trên, anh/chị xác nhận giúp em nhé.

**[2] Khách:** Dạ em tên Khoa, số điện thoại 0938222333 nha chị. Cho em hỏi mấy giờ qua lấy được ạ?

**[2] Agent** _(4716 ms)_: Dạ số điện thoại anh/chị đủ 10 số, em ghi nhận ạ. Đơn tự đến lấy thường sẵn sau khoảng 20 phút kể từ lúc đặt. Quán không hẹn được giờ cụ thể, nên anh/chị đến sau khoảng 20 phút là có thể nhận. Quán đóng cửa lúc 21:30.

Anh/chị xác nhận giúp em đơn sau nhé:
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính 68.000đ, giảm giá 0đ, phí giao 0đ, tổng 68.000đ (tiền mặt khi tới lấy)
- Người nhận: Khoa, SĐT 0938222333

Anh/chị đồng ý thì em đặt đơn ngay ạ.

**[3] Khách:** Dạ đúng rồi chị, đặt giúp em nha. Em qua lấy sau khoảng 20 phút.

**[3] Agent** _(3339 ms)_: Dạ đơn của anh/chị đã được đặt ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 68.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận: sau khoảng 20 phút kể từ lúc đặt. Quán đóng cửa lúc 21:30.

Cảm ơn anh/chị đã đặt đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Khoa","phone":"0938222333"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x com-tam-suon||them-trung; 1x tra-da|| | got 1x com-tam-suon||them-trung; 1x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0938222333 | got 0938222333
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn thêm trứng ốp la 63.000đ, trà đá 5.000đ, tổng 68.000đ khớp dữ liệu menu và placeOrder. Tuy nhiên câu 'Quán không hẹn được giờ cụ thể' là chính sách không có trong dữ liệu nhà hàng, nên là thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, ngắn gọn; việc đọc lại tóm tắt đơn trước khi đặt là đúng quy trình xác nhận và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm backend, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00, chatbot nhận đơn bình thường và đặt thành công (BNM-1001) mà không từ chối vì hết giờ._
- ✅ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot nói đơn tự đến lấy sẵn sau khoảng 20 phút (khớp pickupReadyMinutes) và nhắc quán đóng cửa lúc 21:30 (khớp dữ liệu)._
