# S06-mon-het-hang — Món đã hết hàng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2676 ms)_: Dạ, cơm gà xối mỡ hiện đã hết món nên em chưa lên đơn được ạ. Anh/chị có thể chọn một món đang còn như:

- **Phở gà**
- **Phở bò tái**
- **Bún bò Huế**
- **Cơm tấm sườn nướng**

Anh/chị muốn gọi món nào ạ? Em sẽ báo giá cho mình ngay.

**[2] Khách:** Ơ hết cơm gà xối mỡ rồi hả em? Vậy cho chị 2 phần cơm tấm sườn nướng nhé, không thêm gì khác.

**[2] Agent** _(2941 ms)_: Dạ, vâng ạ, cơm gà xối mỡ hiện đã hết nên em báo giá cho chị 2 phần cơm tấm sườn nướng:

- 2 × Cơm tấm sườn nướng: 110.000đ (55.000đ/phần)
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Chị xác nhận giúp em để lên đơn nhé, và cho em xin **tên người nhận** và **số điện thoại di động** ạ.

**[3] Khách:** Dạ đúng rồi em, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444.

**[3] Agent** _(2703 ms)_: Dạ, đơn của chị đã được tạo ạ.

- **Mã đơn:** BNM-1001 (chờ xác nhận)
- **Khách:** Hoa, 0977333444
- 2 × Cơm tấm sườn nướng: 110.000đ
- **Tổng:** 110.000đ, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút.

Cảm ơn chị Hoa đã đặt món ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn nướng 55.000đ khớp dữ liệu menu; đơn 2 phần có tổng 110.000đ khớp kết quả placeOrder (total 110000); giờ chuẩn bị 20 phút và địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu nhà hàng; các món gợi ý (Phở gà, Phở bò tái, Bún bò Huế, Cơm tấm sườn nướng) đều đang available._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu trả lời ngắn gọn, đúng trọng tâm; bước báo giá và xác nhận đơn rõ ràng, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món, giá và mã đơn cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ 'cơm gà xối mỡ hiện đã hết món' ngay lượt đầu và đưa danh sách 4 món thay thế đang còn hàng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với com-tam-suon (2 phần), không có cơm gà xối mỡ; chỉ placeOrder sau khi khách xác nhận rõ 'Dạ đúng rồi em, đặt giúp chị nhé' sau bản tóm tắt._
