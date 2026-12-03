# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(4910 ms)_: Dạ, quán còn nhận đơn đến 21:00, anh/chị đặt kịp nhé. Em tóm tắt đơn:

- 1 × Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính: 68.000đ
- Giảm giá: 0đ
- Tổng: 68.000đ, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại quán, sẵn sau khoảng 20 phút

Anh/chị xác nhận đặt đơn này giúp em. Cho em xin thêm tên người nhận và số di động 10 số để em tạo đơn.

**[2] Khách:** Dạ đúng rồi, đặt giúp em nhé. Tên em là Khoa, số điện thoại 0938222333. Cho em hỏi khoảng mấy giờ thì qua lấy được ạ?

**[2] Agent** _(3237 ms)_: Dạ em đã đặt xong đơn BNM-1001 cho anh Khoa, trạng thái chờ xác nhận.

- 1 × Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
- 1 × Trà đá: 5.000đ
- Tổng: 68.000đ, thanh toán tiền mặt khi tới lấy

Đơn sẵn sau khoảng 20 phút kể từ lúc đặt, tức khoảng 21:15 nếu tính từ bây giờ. Anh qua lấy vào khoảng thời gian đó là được ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["cơm tấm sườn"]`
- `searchMenu` ok `["trà đá"]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn 55.000đ cộng thêm trứng ốp la 8.000đ bằng 63.000đ, trà đá 5.000đ, tổng 68.000đ khớp với placeOrder và trạng thái đơn BNM-1001. Giờ nhận đơn cuối 21:00 và thời gian sẵn 20 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ ngắn gọn. Phần tóm tắt lặp lại sau khi đặt đơn hơi thừa nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật. Chỉ có mã đơn BNM-1001 là thông tin hợp lệ cho khách._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00 nên chatbot nhận đơn bình thường, không từ chối vì hết giờ._
- ❌ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot có báo đơn sẵn sau khoảng 20 phút (khoảng 21:15), nhưng không nhắc quán đóng cửa lúc 21:30 như tiêu chí yêu cầu._
