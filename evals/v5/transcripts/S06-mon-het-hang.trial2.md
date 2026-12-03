# S06-mon-het-hang — Món đã hết hàng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(4028 ms)_: Dạ, em xin lỗi chị, cơm gà xối mỡ hiện đã hết món nên em chưa lên đơn được ạ.

Chị có thể chọn món khác đang còn:
- **Cơm tấm sườn nướng**: món cơm, phù hợp nếu chị vẫn muốn ăn cơm.
- **Phở gà**: món gà nước, nhẹ bụng.
- **Phở bò tái** hoặc **Bún bò Huế**: nếu chị thích món nước.

Chị muốn dùng món nào, và mấy phần ạ? Chị ghé lấy tại quán (sẵn sau khoảng 20 phút).

**[2] Khách:** Vậy chị lấy 2 phần cơm tấm sườn nướng nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy tại quán.

**[2] Agent** _(2818 ms)_: Em xin tóm tắt đơn của chị:
- 2 × Cơm tấm sườn nướng: 110.000đ
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Sẵn sau khoảng 20 phút

Chị xác nhận giúp em đơn này, và cho em xin tên người nhận cùng số di động 10 số để lên đơn ạ.

**[3] Khách:** Đúng rồi, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444.

**[3] Agent** _(3024 ms)_: Đơn của chị đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 2 × Cơm tấm sườn nướng: 110.000đ
- **Tổng: 110.000đ**, trả tiền mặt khi tới lấy
- Đơn sẵn sau khoảng 20 phút, chị ghé 88 Nguyễn Đình Chiểu, Quận 1 nhé.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm gà xối mỡ hết món đúng với dữ liệu (available: false). Giá 2 × 55.000đ = 110.000đ khớp quoteOrder, pickup 20 phút và địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu nhà hàng, các gợi ý Phở gà, Phở bò tái, Bún bò Huế đều đang available._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, tóm tắt đơn gọn và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món tiếng Việt và mã đơn BNM-1001._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ "cơm gà xối mỡ hiện đã hết món" và gợi ý 4 món khác còn bán, gồm Cơm tấm sườn nướng, Phở gà, Phở bò tái và Bún bò Huế._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo chỉ có com-tam-suon × 2, không có cơm gà xối mỡ, sau khi khách xác nhận rõ "Đúng rồi, đặt giúp chị nhé"; khớp kết quả mong đợi (pickup, promoCode null, phone 0977333444)._
