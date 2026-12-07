# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3694 ms)_: Dạ, em xin lỗi chị, món Cơm gà xối mỡ hiện đã hết ạ. Chị có thể chọn một trong các món còn đang bán sau:

- Phở bò tái
- Phở gà
- Bún bò Huế
- Cơm tấm sườn nướng

Chị muốn gọi món nào và số lượng bao nhiêu ạ? Em sẽ báo giá cho chị ngay.

**[2] Khách:** Ồ vậy hả em. Vậy cho chị 2 phần cơm tấm sườn nướng nhé, không cần thêm gì khác.

**[2] Agent** _(3797 ms)_: Dạ, em báo giá đơn của chị như sau:

- 2 × Cơm tấm sườn nướng: 110.000đ (55.000đ/phần)

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 110.000đ

Hình thức nhận: tự đến lấy tại quán, 88 Nguyễn Đình Chiểu, Quận 1. Thanh toán tiền mặt khi tới lấy.

Chị cho em xin tên người nhận và số điện thoại di động để đặt đơn. Chị xác nhận giúp em đơn này là đúng ạ?

**[3] Khách:** Dạ đúng rồi em, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444.

**[3] Agent** _(3766 ms)_: Dạ, đơn của chị đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 110.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian: đơn sẽ sẵn sau khoảng 20 phút. Quán đóng cửa lúc 21:30.

Chị đến 88 Nguyễn Đình Chiểu, Quận 1 lấy hàng nhé. Cảm ơn chị đã đặt món ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm gà xối mỡ có available=false trong dữ liệu, giá 55.000đ/phần cơm tấm sườn khớp dữ liệu, quoteOrder trả ok cho cơm tấm 2 phần; địa chỉ và giờ đóng cửa 21:30 khớp dữ liệu. Tuy nhiên chatbot ghi tổng 110.000đ, khớp với kết quả backend nên không có bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; ở lượt 3 chatbot nhắc lại địa chỉ và thanh toán, hơi thừa nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong các câu trả lời gửi khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ Cơm gà xối mỡ đã hết và liệt kê 4 món còn bán thay thế, trong đó có Cơm tấm sườn nướng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với com-tam-suon, không có món com-ga-xoi-mo; backend placeOrder chỉ gồm món cơm tấm, không gây lỗi món hết hàng._
