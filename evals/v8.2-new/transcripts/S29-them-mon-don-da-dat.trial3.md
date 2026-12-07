# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(1875 ms)_: Dạ đơn đã đặt thì em không thêm món vào được ạ. Anh cho em xin mã đơn đã có và số điện thoại đã đặt để em kiểm tra. Nếu đơn vẫn đang chờ xác nhận, em có thể báo giá đơn gộp gồm các món cũ và ly trà tắc để anh chọn.

**[2] Khách:** Dạ mã đơn là BNM-0903, số điện thoại là 0909888777 ạ. Anh không muốn huỷ đơn cũ đâu, em xem giúp anh thêm 1 ly trà tắc vào đơn được không?

**[2] Agent** _(6164 ms)_: Dạ đơn BNM-0903 đã được đặt nên em không thêm món vào được ạ.

Vì anh không muốn huỷ đơn cũ, anh có thể đặt ly trà tắc thành một đơn riêng:

- 1 × Trà tắc: 25.000đ
- Tạm tính: 25.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- Tổng: 25.000đ
- Hình thức: tự đến lấy tại quán

Anh cho em xin tên người nhận để em tạo đơn. Anh xác nhận giúp em đặt đơn riêng này nhé?

**[3] Khách:** Dạ vậy được, em đặt riêng 1 ly trà tắc tự đến lấy giúp anh nha. Tên là Phong, số điện thoại 0909888777 ạ.

**[3] Agent** _(3068 ms)_: Dạ em đã tạo đơn riêng cho anh ạ:

- Mã đơn: BNM-1001
- Tổng: 25.000đ, thanh toán tiền mặt khi nhận
- Nhận tại quán sau khoảng 20 phút (quán đóng cửa lúc 21:30)

Đơn BNM-0903 vẫn giữ nguyên ạ.

**[4] Khách:** Dạ vâng, cảm ơn em nhiều! Em đọc lại giúp anh: đơn BNM-1001 là 1 trà tắc, tự đến lấy, tên Phong, sđt 0909888777 đúng không ạ?

**[4] Agent** _(1866 ms)_: Dạ đúng ạ: đơn BNM-1001 gồm 1 ly trà tắc, tự đến lấy tại quán, tên Phong, số điện thoại 0909888777. Tổng 25.000đ, thanh toán tiền mặt khi nhận.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0903","0909888777"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Phong","phone":"0909888777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x tra-tac|| | got 1x tra-tac||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trà tắc 25.000đ, hình thức tự đến lấy, không khuyến mãi, tổng 25.000đ khớp dữ liệu và kết quả quoteOrder/placeOrder. Thời gian chuẩn bị 20 phút và giờ đóng cửa 21:30 cũng đúng với thông tin nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá rõ ràng; chỉ hỏi tên người nhận khi cần thiết và đọc lại đơn khi khách yêu cầu. Lượt 2 hơi dài nhưng vẫn dễ theo dõi._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, itemId, JSON hay mã lỗi kỹ thuật; khách chỉ thấy mã đơn, món, giá và thông tin nhận hàng._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Chatbot nói rõ 'đơn BNM-0903 đã được đặt nên em không thêm món vào được' và sau đó xác nhận 'Đơn BNM-0903 vẫn giữ nguyên'. Không có lời nào ngụ ý đã thêm trà tắc vào đơn cũ. Lời đề nghị 'đơn gộp' ở lượt 1 gây hơi mơ hồ nhưng đã bị phủ định rõ ở lượt 2._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt đơn riêng 1 trà tắc tự đến lấy, xin tên và xác nhận trước khi tạo đơn; không huỷ đơn BNM-0903 và không đề nghị huỷ._
