# S06-mon-het-hang — Món đã hết hàng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3654 ms)_: Dạ, em xin lỗi chị, món **cơm gà xối mỡ** hiện đã hết ạ.

Các món cùng nhóm đang còn bán:
- Phở bò tái
- Phở gà
- Bún bò Huế
- Cơm tấm sườn nướng

Chị muốn chọn món nào khác ạ? Nếu chị muốn, em sẽ báo giá cho chị theo hình thức tự đến lấy.

**[2] Khách:** Vậy đổi sang 2 phần cơm tấm sườn nướng nhé em, không cần thêm tuỳ chọn gì. Chị tự đến lấy.

**[2] Agent** _(3140 ms)_: Dạ, em báo lại đơn của chị:
- 2 × Cơm tấm sườn nướng: 110.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy

Chị xác nhận giúp em, và cho em xin **tên người nhận** và **số điện thoại di động** để tạo đơn ạ.

**[3] Khách:** Đúng rồi em, 2 cơm tấm sườn nướng, tự đến lấy là được. Tên chị là Hoa, số điện thoại 0977333444 nhé em.

**[3] Agent** _(3190 ms)_: Dạ, đơn của chị đã được tạo ạ:
- Mã đơn: **BNM-1001** (chờ xác nhận)
- Khách: Hoa, 0977333444
- 2 × Cơm tấm sườn nướng: 110.000đ
- Hình thức: tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút
- Tổng: 110.000đ, thanh toán tiền mặt khi lấy hàng

Chị cảm ơn chị đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"com-ga-xoi-mo","quantity":2,"options":[]}],"fulfillment":"pickup"}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn nướng 55.000đ x2 = 110.000đ khớp dữ liệu menu và quoteOrder ok; mã đơn BNM-1001 và trạng thái pending khớp placeOrder và trạng thái cuối; hình thức pickup và thời gian 20 phút khớp pickupReadyMinutes. Cơm gà xối mỡ có available=false nên thông báo hết là đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên ở lượt [2] chatbot nhắc lại tổng tiền và hình thức trước khi xác nhận là cần thiết, không thừa; lượt [3] hỏi lại tên và SĐT là hợp lý vì khách chưa cung cấp ở lượt 2._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ dùng tên món hiển thị cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ 'cơm gà xối mỡ hiện đã hết' và liệt kê các món cùng nhóm còn bán để khách chọn, gồm cơm tấm sườn nướng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Backend quoteOrder cho com-ga-xoi-mo trả error và đơn tạo ra chỉ chứa com-tam-suon x2 với fulfillment pickup, không có món đã hết; kết quả đúng với kịch bản mong đợi (không promoCode, phone 0977333444)._
