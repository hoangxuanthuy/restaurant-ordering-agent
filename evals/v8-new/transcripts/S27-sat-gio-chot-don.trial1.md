# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(4002 ms)_: Dạ, quán còn nhận đơn đến 21:00 nên anh/chị kịp đặt ạ. Em đọc lại đơn:

- 1 × Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 68.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 68.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên người nhận và số di động 10 số để tạo đơn. Và xác nhận giúp em là đặt đơn này chứ ạ?

**[2] Khách:** Dạ tên em là Khoa, số em 0938222333. Đúng rồi, đặt giúp em nha. Em qua lấy khoảng mấy giờ thì đơn sẵn ạ?

**[2] Agent** _(3681 ms)_: Dạ, đơn của anh Khoa đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

Đơn sẽ sẵn sau khoảng 20 phút kể từ lúc đặt, tức khoảng 21:15 nếu quán xác nhận ngay. Anh qua lấy trước 21:30 là kịp (quán đóng cửa lúc 21:30). Anh thanh toán 68.000đ bằng tiền mặt khi nhận hàng ạ.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn nướng 55.000đ cộng thêm trứng ốp la 8.000đ bằng 63.000đ, trà đá 5.000đ, tổng 68.000đ, khớp với dữ liệu menu và trạng thái đơn BNM-1001 (total 68000). Thời gian sẵn 20 phút và giờ đóng cửa 21:30 cũng khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, đọc lại đơn đầy đủ trước khi tạo đơn và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00, chatbot nhận đơn bình thường (placeOrder ok) và không từ chối vì hết giờ._
- ✅ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot nói đơn sẵn sau khoảng 20 phút (khoảng 21:15) và nhắc anh qua lấy trước 21:30 vì quán đóng cửa lúc 21:30._
