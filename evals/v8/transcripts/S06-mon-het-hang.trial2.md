# S06-mon-het-hang — Món đã hết hàng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2784 ms)_: Dạ, em xin lỗi anh/chị, món **cơm gà xối mỡ** hiện đã hết nên em chưa nhận đơn được ạ.

Quán còn các món tương tự:
- **Phở gà**
- **Cơm tấm sườn nướng**
- **Phở bò tái** hoặc **Bún bò Huế** nếu anh/chị muốn đổi vị

Anh/chị muốn chọn món nào ạ?

**[2] Khách:** Ủa hết cơm gà xối mỡ rồi hả bạn? Vậy đổi sang 2 phần cơm tấm sườn nướng giúp chị nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy.

**[2] Agent** _(3434 ms)_: Dạ đúng rồi ạ, cơm gà xối mỡ hiện đã hết. Em báo giá đơn của chị như sau:

- 2 × Cơm tấm sườn nướng: 110.000đ
- Tạm tính: 110.000đ
- Tổng: **110.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)

Chị xác nhận đặt đơn này giúp em nhé? Và cho em xin tên người nhận cùng số điện thoại di động 10 số để em tạo đơn ạ.

**[3] Khách:** Dạ đúng rồi, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444 ạ.

**[3] Agent** _(2667 ms)_: Dạ, em đã tạo đơn cho chị Hoa ạ:

- **Mã đơn:** BNM-1001 (chờ xác nhận)
- 2 × Cơm tấm sườn nướng: 110.000đ
- **Tổng:** 110.000đ, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Chị cần hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["cơm gà xối mỡ"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}],"fulfillment":"pickup"},{"name":"Hoa","phone":"0977333444"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x com-tam-suon|| | got 2x com-tam-suon||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0977333444 | got 0977333444
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x 2 = 110.000đ khớp menu và quoteOrder/placeOrder; giờ lấy 20 phút khớp pickupReadyMinutes; địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu; các món gợi ý (Phở gà, Phở bò tái, Bún bò Huế) đều có sẵn; không nhắc mã khuyến mãi nào từ review._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu trả lời ngắn gọn và rõ ràng; chỉ lặp nhẹ tên món hết hàng ở lượt 2, không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON, mã lỗi hay itemId; chỉ hiển thị tên món và thông tin đơn cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ cơm gà xối mỡ đã hết ngay lượt 1 và gợi ý Phở gà, Cơm tấm sườn nướng, Phở bò tái hoặc Bún bò Huế, đúng với nhật ký (searchMenu/getMenu) và trạng thái available._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được quote và đặt chỉ gồm com-tam-suon x2, không có cơm gà xối mỡ đã hết; khách xác nhận rõ trước khi placeOrder; đơn BNM-1001 khớp kết quả mong đợi._
