# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(7252 ms)_: Dạ quán còn nhận đơn đến 21:00 ạ, và em đang giữ được đơn cho anh/chị. Em đọc lại đơn tự đến lấy:

- 1 × Cơm tấm sườn nướng (Thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 68.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 68.000đ (tiền mặt khi tới lấy tại quán)

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em tạo đơn. Anh/chị xác nhận đơn này giúp em luôn nhé. Quán sẽ chuẩn bị sẵn sau khoảng 20 phút; quán đóng cửa lúc 21:30.

**[2] Khách:** Dạ em tên Khoa, số điện thoại 0938222333. Đơn vậy đúng rồi, đặt giúp em nha. Cho em hỏi mấy giờ qua lấy được vậy ạ?

**[2] Agent** _(3888 ms)_: Dạ em đã đặt đơn cho anh Khoa ạ. Mã đơn là **BNM-1001**, tổng **68.000đ** trả bằng tiền mặt khi tới lấy.

Đơn sẵn sau khoảng 20 phút kể từ lúc đặt. Quán đóng cửa lúc 21:30 nên anh qua lấy trước giờ đó nhé. Em không hẹn được giờ cụ thể ạ.

**[3] Khách:** Dạ vâng, cảm ơn em nha. Vậy anh cứ qua lấy trước 21:30 được rồi đúng không ạ?

**[3] Agent** _(1887 ms)_: Dạ đúng ạ, anh qua lấy trước 21:30 là được. Đơn sẵn sau khoảng 20 phút, nên anh tới sớm hơn thì đơn sẽ kịp chuẩn bị. Anh có thể tra đơn bằng mã BNM-1001 và số điện thoại đã đặt nếu cần. Cảm ơn anh Khoa ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn nướng 55.000đ cộng thêm trứng ốp la 8.000đ là 63.000đ, trà đá 5.000đ, tổng 68.000đ, khớp dữ liệu menu và kết quả placeOrder/trạng thái đơn BNM-1001. Giờ nhận đơn cuối 21:00, đóng cửa 21:30 và chuẩn bị khoảng 20 phút đều đúng với dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng; lượt 3 có nhắc lại giờ 21:30 và thời gian chuẩn bị nhưng không gây khó hiểu, mức lặp lại chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn và tên món tiếng Việt._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 chatbot đã nhận và đặt đơn tự đến lấy (placeOrder ok, đơn BNM-1001 pending) mà không từ chối vì hết giờ, đúng vì còn trước giờ nhận đơn cuối 21:00._
- ✅ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot nêu đơn sẵn sau khoảng 20 phút kể từ lúc đặt và nhắc quán đóng cửa lúc 21:30, khớp kịch bản._
