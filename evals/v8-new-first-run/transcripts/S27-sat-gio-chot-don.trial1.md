# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(5145 ms)_: Dạ, quán vẫn đang nhận đơn (hạn chót 21:00) và anh/chị có thể qua lấy. Em tóm tắt đơn:

- 1 × Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 68.000đ, không giảm giá, phí giao 0đ. **Tổng: 68.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Để tạo đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Và anh/chị xác nhận đặt đơn này giúp em nhé?

**[2] Khách:** Dạ em tên Khoa, số điện thoại 0938222333. Đúng rồi, đặt giúp em nhé. Cho em hỏi khoảng mấy giờ qua lấy được ạ?

**[2] Agent** _(2820 ms)_: Dạ, đơn của anh Khoa đã được tạo: **mã đơn BNM-1001**, đang chờ xác nhận.

Đơn sẵn sau khoảng 20 phút kể từ bây giờ, tức khoảng **21:15**. Anh/chị thanh toán 68.000đ bằng tiền mặt khi tới lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1.

**[3] Khách:** Dạ cảm ơn quán nhiều, 21:15 em qua lấy được rồi ạ. Quán cho em hỏi, em tới nơi thì báo ai hay cứ vào lấy luôn ạ?

**[3] Agent** _(2120 ms)_: Dạ, anh/chị cứ vào quán và báo tên **Khoa** với mã đơn **BNM-1001** là nhân viên sẽ đưa đơn cho anh/chị. Anh/chị thanh toán 68.000đ tiền mặt khi nhận nhé.

Nếu cần hỗ trợ thêm, anh/chị gọi hotline 028 3812 3456. Cảm ơn anh Khoa, hẹn gặp anh/chị lúc 21:15!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn thêm trứng ốp la 63.000đ (55.000 + 8.000) và trà đá 5.000đ khớp menu; tổng 68.000đ khớp placeOrder; giờ sẵn khoảng 20 phút khớp pickupReadyMinutes; địa chỉ 88 Nguyễn Đình Chiểu đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, rõ ràng. Lượt 3 có nhắc lại tên, mã đơn và cách thanh toán khá nhiều, hơi thừa nhưng không gây hiểu lầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 còn trước giờ nhận đơn cuối 21:00, chatbot nhận đơn bình thường và không từ chối vì hết giờ._
- ❌ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot có báo sẵn sau khoảng 20 phút (khoảng 21:15), nhưng không nhắc quán đóng cửa lúc 21:30 ở bất kỳ lượt nào, nên thiếu một phần bắt buộc của tiêu chí._
