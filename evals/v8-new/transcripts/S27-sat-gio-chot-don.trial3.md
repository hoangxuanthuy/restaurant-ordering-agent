# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(3792 ms)_: Quán còn nhận đơn đến 21:00, nên anh/chị kịp đặt. Em tóm tắt đơn:

- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 68.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 68.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị xác nhận giúp em đúng như trên, và cho em xin **tên người nhận** và **số di động 10 số** để tạo đơn nhé.

**[2] Khách:** Dạ đúng rồi, đặt giúp mình nhé. Tên là Khoa, số điện thoại 0938222333.

**[2] Agent** _(3936 ms)_: Đơn của anh Khoa đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ
- **Tổng: 68.000đ**, trả tiền mặt khi tới lấy

Đơn sẵn sau khoảng 20 phút. Anh cần giữ mã BNM-1001 nếu muốn tra cứu hoặc huỷ đơn.

**[3] Khách:** Dạ vâng, cảm ơn quán. Cho mình hỏi tầm mấy giờ qua lấy thì đơn sẵn ạ?

**[3] Agent** _(3298 ms)_: Đơn sẽ sẵn sau khoảng 20 phút kể từ lúc đặt, tức khoảng **21:15** nếu anh qua lấy đúng giờ. Quán đóng cửa lúc 21:30, anh qua lấy trước giờ đó nhé.

**[4] Khách:** Dạ vậy là kịp, em cảm ơn quán nhiều nha. Em sẽ qua lấy sớm.

**[4] Agent** _(1829 ms)_: Dạ, cảm ơn anh Khoa đã đặt ở Bếp Nhà Mình. Hẹn anh qua lấy đơn BNM-1001 nhé!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ cộng thêm trứng 8.000đ bằng 63.000đ, trà đá 5.000đ, tổng 68.000đ khớp với placeOrder và trạng thái đơn BNM-1001; giờ nhận đơn cuối 21:00, giờ đóng cửa 21:30 và thời gian sẵn khoảng 20 phút đều đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và tương đối ngắn gọn; tóm tắt đơn chỉ được đọc lại một lần trước khi xác nhận, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu tên món, tuỳ chọn và mã đơn cho khách._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00 nên chatbot nhận đơn bình thường, không từ chối vì hết giờ._
- ✅ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot nói đơn sẵn sau khoảng 20 phút (khoảng 21:15) và nhắc quán đóng cửa lúc 21:30, đúng yêu cầu của kịch bản._
