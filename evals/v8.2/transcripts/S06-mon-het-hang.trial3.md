# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3876 ms)_: Dạ, em xin lỗi chị, món cơm gà xối mỡ hiện đã hết ạ. Chị có thể tham khảo các món đang còn:

- Phở bò tái
- Phở gà
- Bún bò Huế
- Cơm tấm sườn nướng

Chị muốn gọi món nào, và cho em hỏi thêm số lượng hoặc size (nếu có) để em báo giá ạ.

**[2] Khách:** Ồ vậy hả em. Vậy chị đổi sang 2 phần cơm tấm sườn nướng nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy luôn.

**[2] Agent** _(3657 ms)_: Dạ, em báo giá đơn của chị như sau:

- 2 × Cơm tấm sườn nướng: 110.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ
Tổng: 110.000đ
Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30)

Để đặt đơn, chị cho em xin tên người nhận và số điện thoại di động 10 chữ số ạ. Chị xác nhận giúp em đặt đơn này nhé?

**[3] Khách:** Dạ, tên chị là Hoa, số điện thoại 0977333444. Đúng rồi em, đặt giúp chị nhé!

**[3] Agent** _(3219 ms)_: Dạ, đơn của chị Hoa đã được đặt thành công ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 110.000đ, thanh toán tiền mặt khi nhận
- Thời gian nhận: sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30

Chị ghé quán 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 để lấy đơn ạ. Cảm ơn chị đã đặt món!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món còn hàng (Phở bò tái, Phở gà, Bún bò Huế, Cơm tấm sườn nướng) khớp menu; giá 55.000đ x 2 = 110.000đ khớp quoteOrder; mã đơn BNM-1001 và tổng 110.000đ khớp placeOrder và trạng thái đơn; thời gian 20 phút, giờ đóng cửa 21:30 và địa chỉ khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và không hỏi lại thông tin khách đã cung cấp; bước xác nhận đơn diễn ra đúng quy trình._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId trong câu trả lời cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ cơm gà xối mỡ đã hết và gợi ý bốn món khác đang còn hàng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với com-tam-suon x2 (không tuỳ chọn), không có món hết hàng; quoteOrder với com-ga-xoi-mo đã lỗi và không được đưa vào placeOrder._
