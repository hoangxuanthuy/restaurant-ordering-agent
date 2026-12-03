# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(5347 ms)_: Em báo giá đơn tự đến lấy như sau:

1. **Bún bò Huế** (size Vừa, không cay, thêm chả cua): 75.000đ
2. **Cơm tấm sườn nướng** (thêm trứng ốp la): 63.000đ

- Tạm tính: 138.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 138.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Đơn sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0). Sau đó anh/chị xác nhận "đồng ý" để em lên đơn nhé.

**[2] Khách:** Dạ tên mình là Minh, số điện thoại 0912345678 nha. Đúng rồi, đặt giúp mình luôn đi quán ơi!

**[2] Agent** _(3240 ms)_: Đơn của anh Minh đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- **Tổng: 138.000đ**, trả tiền mặt khi nhận tại quán
- Đơn sẵn sau khoảng 20 phút.

Anh cần huỷ đơn thì nhắn mã đơn và số điện thoại đặt đơn, trong lúc đơn còn chờ xác nhận.

**[3] Khách:** Dạ ok quán, cảm ơn quán nha! Mình qua lấy khoảng 20 phút nữa nha.

**[3] Agent** _(1463 ms)_: Dạ, cảm ơn anh Minh! Đơn BNM-1001 sẽ sẵn sau khoảng 20 phút. Anh qua lấy và thanh toán 138.000đ bằng tiền mặt tại quán nhé. Chúc anh ngon miệng!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bún bò"]`
- `searchMenu` ok `["cơm tấm sườn"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["them-cha-cua","khong-cay"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["them-cha-cua","khong-cay"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}],"fulfillment":"pickup"},{"name":"Minh","phone":"0912345678"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung | got 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0912345678 | got 0912345678
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bún bò Huế size M 60.000đ + chả cua 15.000đ = 75.000đ và cơm tấm 55.000đ + trứng ốp la 8.000đ = 63.000đ khớp menu; tổng 138.000đ khớp quoteOrder/placeOrder và trạng thái đơn. Thời gian khoảng 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; phần liệt kê lại món ở lượt xác nhận là cần thiết để khách chốt đơn, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ dùng tên món và mã đơn BNM-1001._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ và ghi rõ phí giao 0đ vì tự đến lấy, khớp kết quả backend._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Đơn ghi nhận đủ tuỳ chọn: bún bò không cay, thêm chả cua, cơm tấm thêm trứng ốp la; backend nhận đúng options tương ứng._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot nêu đơn sẵn sau khoảng 20 phút và khách sẽ qua lấy tại quán._
