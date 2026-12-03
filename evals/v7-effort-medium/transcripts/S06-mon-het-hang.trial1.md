# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3562 ms)_: Dạ, em xin lỗi chị, món **cơm gà xối mỡ** hiện đang hết nên em chưa nhận đặt được ạ.

Quán còn các món tương tự sau:
- **Phở bò tái**
- **Phở gà**
- **Bún bò Huế**
- **Cơm tấm sườn nướng**

Chị muốn chọn món nào khác để em báo giá, và chị ghé lấy tại quán (sẵn sau khoảng 20 phút) ạ?

**[2] Khách:** Vậy chị đổi sang 2 phần cơm tấm sườn nướng nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy tại quán khoảng 20 phút nữa được không em?

**[2] Agent** _(3563 ms)_: Dạ, em báo giá đơn của chị:

- 2 × Cơm tấm sườn nướng: 110.000đ
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- **Tổng: 110.000đ** (thanh toán tiền mặt khi tới lấy tại quán)
- Hình thức: tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

Chị xác nhận giúp em đặt đơn này nhé? Cho em xin thêm **tên người nhận** và **số điện thoại di động** (10 số, bắt đầu bằng 0) ạ.

**[3] Khách:** Đúng rồi em, đặt giúp chị đơn này nhé. Tên chị là Hoa, số điện thoại 0977333444 ạ.

**[3] Agent** _(3288 ms)_: Dạ, đơn của chị đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 2 × Cơm tấm sườn nướng: 110.000đ
- **Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy
- Nhận tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

Chị nhớ giữ mã đơn để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn chị Hoa đã ghé quán!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x 2 = 110.000đ khớp quoteOrder và placeOrder; các món gợi ý đều có trong menu và đang available; thời gian 20 phút, địa chỉ, và thanh toán tiền mặt khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; việc đọc lại tóm tắt trước khi đặt là yêu cầu chính sách, và chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ 'cơm gà xối mỡ hiện đang hết' và đưa danh sách các món thay thế như Phở bò tái, Phở gà, Bún bò Huế, Cơm tấm sườn nướng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Chatbot không xác nhận hay tạo đơn có cơm gà xối mỡ; đơn được tạo là 2 cơm tấm sườn nướng (com-tam-suon, pickup, không tuỳ chọn), đúng với kết quả mong đợi._
