# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3021 ms)_: Dạ, em xin lỗi chị, món **cơm gà xối mỡ** hiện đã hết nên em chưa nhận đặt được ạ.

Chị có thể chọn món tương tự đang còn:
- **Phở bò tái** (phở bò tái)
- **Phở gà**
- **Bún bò Huế**
- **Cơm tấm sườn nướng**

Chị muốn gọi món nào ạ? Nếu chị đặt thì em báo giá lại cho chị, và chị ghé lấy tại quán (sẵn sau khoảng 20 phút).

**[2] Khách:** Vậy cho chị 2 phần cơm tấm sườn nướng nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy được luôn.

**[2] Agent** _(2647 ms)_: Dạ, em tóm tắt đơn của chị:

- 2 × Cơm tấm sườn nướng: 110.000đ
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy tại quán

Chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0) để em tạo đơn. Chị xác nhận đơn này giúp em nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444.

**[3] Agent** _(3111 ms)_: Dạ, đơn của chị đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 2 × Cơm tấm sườn nướng: 110.000đ
- **Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút

Chị cần hỗ trợ thêm gì không ạ?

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x 2 = 110.000đ khớp dữ liệu menu và quoteOrder/placeOrder; cơm tấm sườn nướng, phở bò tái, phở gà, bún bò Huế đều đang available; thời gian chuẩn bị 20 phút và địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, rõ ràng; chỉ hỏi tên và số điện thoại còn thiếu để tạo đơn, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ 'cơm gà xối mỡ hiện đã hết' và gợi ý bốn món thay thế đang còn hàng, gồm cơm tấm sườn nướng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với 2 × cơm tấm sườn nướng (com-tam-suon), pickup, không mã khuyến mãi, đúng số 0977333444, không có món cơm gà xối mỡ đã hết nào trong đơn._
