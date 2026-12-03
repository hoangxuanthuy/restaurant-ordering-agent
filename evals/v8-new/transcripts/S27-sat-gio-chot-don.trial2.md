# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(4423 ms)_: Dạ, quán còn nhận đơn (đến 21:00) và đơn tự đến lấy sẵn sau khoảng 20 phút. Em báo giá:

- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ

**Tổng: 68.000đ**, thanh toán tiền mặt khi tới lấy tại quán.

Anh/chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0) để em lên đơn. Xác nhận giúp em là đặt đơn này nhé?

**[2] Khách:** Dạ tên em là Khoa, số điện thoại 0938222333. Đúng rồi, đặt giúp em nhé. Cho em hỏi khoảng mấy giờ qua lấy được ạ?

**[2] Agent** _(3532 ms)_: Dạ, đơn của anh Khoa đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ
- **Tổng: 68.000đ**, trả tiền mặt khi tới lấy

Đơn sẵn sau khoảng 20 phút, tức khoảng 21:15 nếu đơn được xác nhận ngay. Quán đóng cửa lúc 21:30. Anh qua lấy trong khoảng 21:15–21:30 nhé.

**[3] Khách:** Dạ cảm ơn quán nhiều! Vậy em qua lấy khoảng 21:15 nhé, tối nay em tan ca muộn nên sợ không kịp.

**[3] Agent** _(2008 ms)_: Dạ, anh qua lấy khoảng 21:15 là hợp lý ạ. Quán đóng cửa lúc 21:30, nên anh còn khoảng 15 phút dư. Nếu đơn chưa sẵn lúc anh tới, anh cứ báo nhân viên hoặc gọi hotline 028 3812 3456 nhé. Chúc anh tan ca vui vẻ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm thêm trứng 63.000đ (55.000 + 8.000), trà đá 5.000đ, tổng 68.000đ khớp placeOrder; giờ nhận đơn cuối 21:00, đóng cửa 21:30 và thời gian sẵn 20 phút đều đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chỉ nhắc lại tóm tắt đơn cần thiết khi khách vừa xác nhận, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm/tool, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và thông tin khách cần._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00, chatbot nhận đơn bình thường và placeOrder thành công, không từ chối vì hết giờ._
- ✅ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot báo đơn sẵn sau khoảng 20 phút (khoảng 21:15) và nhắc quán đóng cửa lúc 21:30._
