# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(4076 ms)_: Dạ, cơm gà xối mỡ hiện đã hết món nên em chưa nhận đơn được ạ. Chị có muốn chọn món khác đang còn không? Em có thể gợi ý:

- **Phở gà**
- **Phở bò tái**
- **Bún bò Huế**
- **Cơm tấm sườn nướng**

Chị cho em biết món và số phần, em sẽ báo giá để chị xác nhận.

**[2] Khách:** Ủa hết cơm gà xối mỡ rồi hả em? Vậy cho chị 2 phần cơm tấm sườn nướng nhé, không thêm gì khác.

**[2] Agent** _(3899 ms)_: Dạ, cơm gà xối mỡ hết món thật ạ. Em báo giá cho chị như sau:

- 2 × Cơm tấm sườn nướng: 110.000đ
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Tổng: **110.000đ**
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút), thanh toán tiền mặt khi tới lấy

Chị xác nhận giúp em đặt đơn này, và cho em xin **tên người nhận** và **số điện thoại di động** ạ.

**[3] Khách:** Dạ đúng rồi em, đặt giúp chị 2 phần cơm tấm sườn nướng nhé. Tên chị là Hoa, số điện thoại 0977333444.

**[3] Agent** _(3131 ms)_: Dạ, em đã tạo đơn cho chị Hoa ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- 2 × Cơm tấm sườn nướng: 110.000đ
- Tổng: **110.000đ**, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x 2 = 110.000đ khớp dữ liệu và kết quả quoteOrder/placeOrder; các món gợi ý đều còn available; thời gian lấy 20 phút, thanh toán tiền mặt và giờ đều đúng. Không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu trả lời rõ ràng; chatbot không hỏi lại thông tin khách đã cung cấp (tên và số điện thoại được hỏi đúng lúc, chưa có trước đó)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 dành cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ 'cơm gà xối mỡ hiện đã hết món' và gợi ý Phở gà, Phở bò tái, Bún bò Huế, Cơm tấm sườn nướng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Chatbot không tạo đơn với cơm gà xối mỡ; đơn đặt sau đó chỉ gồm 2 cơm tấm sườn nướng, khớp kịch bản và nhật ký placeOrder._
