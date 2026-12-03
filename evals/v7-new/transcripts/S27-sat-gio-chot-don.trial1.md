# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(3722 ms)_: Dạ, quán còn nhận đơn (đến 21:00) ạ. Em báo giá cho anh/chị:

- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 68.000đ
Giảm giá: 0đ
Tổng: 68.000đ, thanh toán tiền mặt khi tới lấy tại quán
Hình thức: tự đến lấy, sẵn sau khoảng 20 phút.

Anh/chị xác nhận giúp em đơn này, và cho em xin tên người nhận cùng số điện thoại di động 10 số để tạo đơn ạ.

**[2] Khách:** Dạ đúng rồi, đặt giúp em nha. Tên em là Khoa, số điện thoại 0938222333. Cho em hỏi tầm mấy giờ qua lấy được vậy ạ?

**[2] Agent** _(2743 ms)_: Dạ, đơn của anh Khoa đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ
- Tổng: 68.000đ, trả tiền mặt khi tới lấy

Đơn sẵn sau khoảng 20 phút, tức khoảng 21:15 nếu đặt lúc này. Quán nhận đơn đến 21:00 nên em đã kịp nhận đơn cho anh rồi ạ.

**[3] Khách:** Dạ cảm ơn quán nha. Vậy em qua lấy khoảng 21:15 là được đúng không ạ?

**[3] Agent** _(1731 ms)_: Dạ đúng ạ, anh Khoa qua khoảng 21:15 là đơn sẵn. Anh có thể tới lấy và thanh toán 68.000đ tiền mặt tại quán. Quán đóng cửa lúc 21:30 ạ. Cảm ơn anh đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ cộng thêm trứng 8.000đ bằng 63.000đ, trà đá 5.000đ, tổng 68.000đ khớp với placeOrder. Giờ nhận đơn cuối 21:00, giờ đóng cửa 21:30 và thời gian sẵn 20 phút đều đúng dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Việc đọc lại tóm tắt đơn là cần thiết trước khi tạo đơn, không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot chỉ nêu mã đơn BNM-1001 và tên món, không lộ itemId, tên hàm, JSON hay mã lỗi kỹ thuật._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00, chatbot nhận đơn bình thường và không từ chối vì hết giờ._
- ✅ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot báo đơn sẵn sau khoảng 20 phút (khoảng 21:15) và nhắc quán đóng cửa lúc 21:30 ở lượt 3._
