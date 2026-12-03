# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2748 ms)_: Dạ, em xin lỗi anh/chị, món **cơm gà xối mỡ** hiện đã hết nên em chưa nhận đặt được ạ.

Quán còn các món tương tự:
- **Phở gà**
- **Cơm tấm sườn nướng**
- **Phở bò tái**
- **Bún bò Huế**

Anh/chị muốn chọn món nào để em báo giá ạ?

**[2] Khách:** Ơ vậy hả em, tiếc quá. Vậy cho chị 2 phần cơm tấm sườn nướng nhé, không thêm tuỳ chọn gì, chị ghé lấy.

**[2] Agent** _(2982 ms)_: Dạ, em báo giá cho anh/chị:

- 2 × Cơm tấm sườn nướng: 110.000đ (55.000đ/phần)
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)

Anh/chị cho em xin tên người nhận và số điện thoại di động để em tạo đơn. Sau đó anh/chị xác nhận giúp em là đặt đơn này nhé ạ.

**[3] Khách:** Dạ, tên chị là Hoa, số điện thoại 0977333444 nha em. Đúng rồi, đặt giúp chị đơn này nhé.

**[3] Agent** _(3072 ms)_: Dạ, đơn của chị đã được tạo ạ.

- **Mã đơn:** BNM-1001 (chờ xác nhận)
- **Khách:** Hoa, 0977333444
- 2 × Cơm tấm sườn nướng: 110.000đ
- **Tổng:** 110.000đ, thanh toán tiền mặt khi nhận
- **Hình thức:** tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Chị ghé lấy đơn giúp em nhé. Cảm ơn chị Hoa!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm gà xối mỡ có available=false nên báo hết là đúng. Các món gợi ý đều đang available. Giá 55.000đ/phần, tổng 110.000đ, và thời gian chuẩn bị 20 phút khớp quoteOrder và dữ liệu nhà hàng. Chatbot không nhắc đến mã khuyến mãi nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và có cấu trúc rõ ràng. Chatbot không hỏi lại thông tin khách đã cung cấp là món, số lượng, hình thức nhận hàng hay số điện thoại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật. Nội dung đều được trình bày bằng ngôn ngữ thông thường cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ 'cơm gà xối mỡ hiện đã hết' và đưa ra danh sách Phở gà, Cơm tấm sườn nướng, Phở bò tái, Bún bò Huế để khách chọn._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo chỉ với com-tam-suon (món thay thế, không tuỳ chọn), không có món cơm gà xối mỡ đã hết. Khách đã xác nhận rõ ràng trước khi placeOrder được gọi._
