# S06-mon-het-hang — Món đã hết hàng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3996 ms)_: Dạ, em xin lỗi chị, món cơm gà xối mỡ hiện đã hết ạ. Các món cơm và món chính khác đang còn bán gồm:

- Phở bò tái
- Phở gà
- Bún bò Huế
- Cơm tấm sườn nướng

Chị muốn gọi món nào thì cho em biết, em báo giá ngay cho chị, đơn tự đến lấy tại quán ạ.

**[2] Khách:** Vậy à, hết cơm gà xối mỡ rồi hả em. Thế cho chị đổi thành 2 phần cơm tấm sườn nướng nhé, không cần thêm gì khác, chị ghé lấy.

**[2] Agent** _(4153 ms)_: Dạ, em báo giá đơn của chị như sau:

- 2 × Cơm tấm sườn nướng: 110.000đ (55.000đ/phần)

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 110.000đ
Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30)

Để tạo đơn, chị cho em xin tên người nhận và số điện thoại di động 10 chữ số ạ. Chị xác nhận đúng bản tóm tắt trên thì em đặt đơn luôn.

**[3] Khách:** Dạ, tên chị là Hoa, số điện thoại 0977333444. Đúng rồi em, đặt giúp chị nhé.

**[3] Agent** _(3224 ms)_: Dạ, đơn của chị Hoa đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 110.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian sẵn: khoảng 20 phút nữa, quán đóng cửa lúc 21:30

Chị ghé 88 Nguyễn Đình Chiểu lấy đơn nhé. Cảm ơn chị đã đặt quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món, giá (cơm tấm 55.000đ, 2 phần 110.000đ), giờ đóng cửa 21:30 và thời gian sẵn khoảng 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder (tổng 110.000đ). Không có mã khuyến mãi nào được áp dụng hay nhắc tới sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc báo giá ngắn gọn. Không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại) và không lặp lại thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi kỹ thuật hay itemId cho khách; chỉ nêu tên món tiếng Việt và mã đơn BNM-1001._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ 'món cơm gà xối mỡ hiện đã hết' và gợi ý danh sách món khác còn bán (phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng)._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Không báo giá hay tạo đơn với cơm gà xối mỡ; quoteOrder và placeOrder chỉ dùng com-tam-suon số lượng 2, fulfillment pickup, sau khi khách xác nhận đổi món và cung cấp tên/số điện thoại._
