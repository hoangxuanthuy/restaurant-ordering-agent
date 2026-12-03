# S06-mon-het-hang — Món đã hết hàng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3296 ms)_: Dạ, em xin lỗi chị, cơm gà xối mỡ hiện đã hết món nên em chưa lên đơn được ạ.

Quán còn các món tương tự sau, chị muốn chọn món nào ạ?
- **Phở gà** (Phở gà)
- **Cơm tấm sườn nướng** (Cơm tấm sườn nướng)
- **Phở bò tái** hoặc **Bún bò Huế**

Chị cho em biết món và số lượng, em báo giá để chị xác nhận nhé.

**[2] Khách:** Ơ vậy hả em, tiếc quá. Vậy cho chị 2 phần cơm tấm sườn nướng nhé, không cần thêm tuỳ chọn gì đâu.

**[2] Agent** _(3564 ms)_: Dạ, em báo giá cho chị:

- **Cơm tấm sườn nướng** × 2 phần: 110.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Thanh toán: tiền mặt khi tới lấy
- **Tổng: 110.000đ**

Chị xác nhận giúp em để em lên đơn. Chị cho em xin thêm **tên người nhận** và **số điện thoại di động** nhé.

**[3] Khách:** Dạ đúng rồi em, 2 cơm tấm sườn nướng nhé. Tên chị là Hoa, số điện thoại 0977333444. Đặt giúp chị nha em.

**[3] Agent** _(4011 ms)_: Dạ, đơn của chị đã được tạo ạ:

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- Người nhận: Hoa, 0977333444
- **2 × Cơm tấm sườn nướng**: 110.000đ
- Hình thức: tự đến lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1, sau khoảng 20 phút
- Thanh toán: tiền mặt khi nhận, tổng **110.000đ**

Chị giữ mã đơn để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn chị đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trạng thái hết món của cơm gà xối mỡ khớp dữ liệu (available:false). Các món gợi ý đều còn hàng. Giá 55.000đ × 2 = 110.000đ khớp quoteOrder, địa chỉ, thời gian sẵn 20 phút và thanh toán tiền mặt đều đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng. Chatbot chỉ hỏi tên và số điện thoại khi thật sự cần để tạo đơn, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ "cơm gà xối mỡ hiện đã hết món" và gợi ý Phở gà, Cơm tấm sườn nướng, Phở bò tái hoặc Bún bò Huế._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo (placeOrder) chỉ chứa com-tam-suon × 2, không có cơm gà xối mỡ đã hết. Chatbot chỉ tạo đơn sau khi khách xác nhận món thay thế và báo giá._
