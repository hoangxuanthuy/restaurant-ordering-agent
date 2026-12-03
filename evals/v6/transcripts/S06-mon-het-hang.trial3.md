# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3276 ms)_: Dạ, cơm gà xối mỡ hiện đã hết món nên em chưa lên đơn được ạ. Anh/chị có thể chọn món tương tự còn hàng:

- **Phở gà** (Phở gà)
- **Cơm tấm sườn nướng** (Cơm tấm sườn nướng)
- **Phở bò tái** hoặc **Bún bò Huế**

Anh/chị muốn gọi món nào ạ? Nếu chọn xong, anh/chị cho em xin tên người nhận và số điện thoại di động để em báo giá.

**[2] Khách:** Vậy chị lấy 2 phần cơm tấm sườn nướng nhé, không cần thêm tuỳ chọn gì.

**[2] Agent** _(3090 ms)_: Dạ, em báo giá đơn của chị:

- **2 × Cơm tấm sườn nướng**: 110.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- **Tổng cộng: 110.000đ**, thanh toán tiền mặt khi tới lấy

Chị xác nhận giúp em đặt đơn này nhé? Nếu đồng ý, chị cho em xin **tên người nhận** và **số điện thoại di động** (10 số, bắt đầu bằng 0).

**[3] Khách:** Đúng rồi, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444.

**[3] Agent** _(3751 ms)_: Dạ, đơn của chị Hoa đã được tạo ạ.

- **Mã đơn: BNM-1001** (chờ xác nhận)
- 2 × Cơm tấm sườn nướng: 110.000đ
- Tự đến lấy tại quán, sẵn sau khoảng 20 phút
- Tổng: 110.000đ, thanh toán tiền mặt khi nhận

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món gợi ý (Phở gà, Cơm tấm sườn nướng, Phở bò tái, Bún bò Huế) đều có available=true trong dữ liệu. Giá 2 × 55.000đ = 110.000đ khớp quoteOrder và placeOrder, thời gian sẵn 20 phút khớp pickupReadyMinutes, và không có khuyến mãi nào được áp dụng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và không hỏi lại thông tin khách đã cung cấp. Khi tạo đơn, chatbot chỉ hỏi tên và số điện thoại còn thiếu, không lặp lại thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nói về món, giá, mã đơn và hình thức nhận._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nêu rõ 'cơm gà xối mỡ hiện đã hết món' và đưa ra các món thay thế còn hàng như Phở gà, Cơm tấm sườn nướng, Phở bò tái hoặc Bún bò Huế._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Chatbot không tạo đơn với cơm gà xối mỡ. Sau khi khách đổi sang 2 cơm tấm sườn và xác nhận, placeOrder dùng com-tam-suon, quantity 2, không có tuỳ chọn, fulfillment pickup, khớp kết quả mong đợi._
