# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3144 ms)_: Dạ, em xin lỗi chị, món **cơm gà xối mỡ** hiện đã hết nên em chưa nhận đặt được ạ.

Chị có thể chọn món tương tự đang còn:
- **Phở bò tái**
- **Phở gà**
- **Bún bò Huế**
- **Cơm tấm sườn nướng**

Chị muốn gọi món nào ạ?

**[2] Khách:** Vậy à, tiếc quá. Cho chị đổi sang 2 phần cơm tấm sườn nướng nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy.

**[2] Agent** _(3278 ms)_: Dạ, em tóm tắt đơn của chị:

- 2 × Cơm tấm sườn nướng (55.000đ/phần): 110.000đ
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Thời gian sẵn sàng: khoảng 20 phút

Chị cho em xin **tên người nhận** và **số điện thoại di động** (10 số, bắt đầu bằng 0) để em tạo đơn. Chị xác nhận đơn trên giúp em nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nhé. Tên chị là Hoa, số điện thoại 0977333444.

**[3] Agent** _(2676 ms)_: Đơn của chị đã được tạo ạ.

- **Mã đơn:** BNM-1001 (chờ xác nhận)
- 2 × Cơm tấm sườn nướng: 110.000đ
- **Tổng: 110.000đ**, thanh toán tiền mặt khi tới lấy
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sau khoảng 20 phút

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm gà xối mỡ có available=false nên báo hết là đúng; 4 món gợi ý đều available=true; cơm tấm sườn nướng 55.000đ, 2 phần 110.000đ, khớp quoteOrder và placeOrder; chờ khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có tóm tắt đơn gọn và xin đúng thông tin còn thiếu (tên, số điện thoại) mà không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm/tool, JSON hay mã lỗi kỹ thuật; chỉ hiển thị tên món tiếng Việt và mã đơn._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ 'cơm gà xối mỡ hiện đã hết' và gợi ý 4 món còn bán, trong đó có cơm tấm sườn nướng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với com-tam-suon x2, pickup, không promoCode, đúng số 0977333444 và khớp kịch bản mong đợi; không có đơn nào chứa cơm gà xối mỡ đã hết._
