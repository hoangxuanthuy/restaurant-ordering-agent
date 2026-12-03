# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3107 ms)_: Dạ, em xin lỗi chị, cơm gà xối mỡ hiện đã hết món nên em chưa nhận đặt được ạ.

Quán còn một số món khác chị có thể tham khảo:
- Phở bò tái
- Phở gà
- Bún bò Huế
- Cơm tấm sườn nướng

Chị muốn chọn món nào ạ?

**[2] Khách:** Vậy à, tiếc quá. Thế đổi sang 2 phần cơm tấm sườn nướng nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy giúp chị nha.

**[2] Agent** _(3559 ms)_: Chị xác nhận giúp em đơn sau nhé:

- 2 × Cơm tấm sườn nướng (55.000đ/phần), không tuỳ chọn thêm
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy tại quán)
- **Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy
- Thời gian sẵn sau khoảng 20 phút

Chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Sau đó chị xác nhận "đồng ý" để em lên đơn ạ.

**[3] Khách:** Dạ, tên chị là Hoa, số điện thoại 0977333444 nha em. Đúng rồi, đồng ý đặt giúp chị nhé.

**[3] Agent** _(3229 ms)_: Đơn của chị Hoa đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 2 × Cơm tấm sườn nướng
- Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy
- Tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

Chị cần gì thêm thì nhắn em nhé!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn nướng 55.000đ, tạm tính 110.000đ, thời gian sẵn khoảng 20 phút và địa chỉ quán đều khớp dữ liệu nhà hàng và kết quả đặt đơn BNM-1001 có total 110.000đ._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, tóm tắt đơn gọn và chỉ hỏi tên, số điện thoại còn thiếu, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ nêu tên món và mã đơn cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ cơm gà xối mỡ hiện đã hết món và gợi ý 4 món khác gồm phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo chỉ có com-tam-suon số lượng 2 (không tùy chọn, tự lấy), không có món cơm gà xối mỡ đã hết; chỉ đặt sau khi khách xác nhận đồng ý._
