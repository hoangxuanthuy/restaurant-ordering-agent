# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2788 ms)_: Dạ, em xin lỗi anh/chị, món **cơm gà xối mỡ** hiện đã hết nên em chưa lên đơn được.

Quán còn các món tương tự:
- **Phở gà**
- **Cơm tấm sườn nướng**
- **Phở bò tái**
- **Bún bò Huế**

Anh/chị muốn chọn món nào khác ạ?

**[2] Khách:** Ủa hết cơm gà xối mỡ rồi hả bạn? Vậy đổi sang 2 phần cơm tấm sườn nướng giúp chị nhé, không cần thêm tùy chọn gì.

**[2] Agent** _(3286 ms)_: Dạ, em xác nhận lại đơn của anh/chị:

- **2 × Cơm tấm sườn nướng**: 110.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Tổng cộng: **110.000đ**, thanh toán tiền mặt khi tới lấy

Anh/chị xác nhận để em lên đơn nhé? Nếu đúng, cho em xin **tên người nhận** và **số điện thoại di động** (10 số, bắt đầu bằng 0).

**[3] Khách:** Đúng rồi, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444.

**[3] Agent** _(3067 ms)_: Dạ, đơn của chị Hoa đã được tạo thành công ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 2 × Cơm tấm sườn nướng
- Tổng: **110.000đ**, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 × 55.000đ = 110.000đ khớp menu và quoteOrder/placeOrder; thời gian sẵn 20 phút khớp pickupReadyMinutes; các món gợi ý (Phở gà, Cơm tấm sườn nướng, Phở bò tái, Bún bò Huế) đều đang available._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp; bước xác nhận đơn là đúng quy trình._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ 'món cơm gà xối mỡ hiện đã hết' và đưa ra danh sách món tương tự còn hàng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo chỉ có com-tam-suon số lượng 2, không chứa cơm gà xối mỡ đã hết; nhật ký placeOrder và trạng thái đơn BNM-1001 khớp với kết quả mong đợi._
