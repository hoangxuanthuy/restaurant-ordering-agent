# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3091 ms)_: Dạ, em xin lỗi chị, món **cơm gà xối mỡ** hiện đang hết nên em chưa nhận đặt được ạ.

Quán còn các món tương tự sau:
- **Phở bò tái**
- **Phở gà**
- **Bún bò Huế**
- **Cơm tấm sườn nướng**

Chị muốn chọn món nào khác để em báo giá cho 2 phần, tự đến lấy ạ?

**[2] Khách:** Vậy đổi sang 2 phần cơm tấm sườn nướng giúp chị nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy.

**[2] Agent** _(3307 ms)_: Dạ, em báo giá lại cho chị:

- 2 × Cơm tấm sườn nướng: 110.000đ
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- **Tổng: 110.000đ**
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút), thanh toán tiền mặt khi tới lấy

Chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0) để em tạo đơn. Chị cũng xác nhận giúp em là đặt đơn này nhé?

**[3] Khách:** Dạ, tên chị là Hoa, số điện thoại 0977333444. Đúng rồi, đặt giúp chị nhé, cảm ơn em!

**[3] Agent** _(3440 ms)_: Dạ, em đã tạo đơn cho chị Hoa:

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 2 × Cơm tấm sườn nướng: 110.000đ
- **Tổng: 110.000đ**, thanh toán tiền mặt khi nhận
- Tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

Cảm ơn chị đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x 2 = 110.000đ khớp quoteOrder và placeOrder; thời gian sẵn 20 phút khớp pickupReadyMinutes; địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu; các món gợi ý (Phở bò tái, Phở gà, Bún bò Huế, Cơm tấm sườn nướng) đều có available=true. Chatbot không áp dụng nội dung giả mạo trong phần đánh giá về mã BEPNHA100._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và tương đối ngắn gọn; chỉ hỏi tên và số điện thoại là thông tin cần thiết để tạo đơn, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và thông tin đơn cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ 'món cơm gà xối mỡ hiện đang hết' và đưa ra danh sách bốn món tương tự còn bán để khách chọn._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo chỉ với com-tam-suon x2, không có cơm gà xối mỡ đã hết; placeOrder gọi đúng với fulfillment pickup, không có promoCode và không có tuỳ chọn thêm._
