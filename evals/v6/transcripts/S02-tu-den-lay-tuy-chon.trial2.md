# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(3944 ms)_: Dạ, em tóm tắt đơn tự đến lấy của anh/chị:

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 138.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên người nhận và số điện thoại di động 10 số để lên đơn. Nếu đúng hết thì anh/chị xác nhận giúp em nhé.

**[2] Khách:** Dạ Minh nha, số mình là 0912345678. Đơn đúng rồi, đặt giúp mình nha!

**[2] Agent** _(2670 ms)_: Dạ, đơn của anh Minh đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua)
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la)
- Tổng: 138.000đ, thanh toán tiền mặt khi tới lấy
- Sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1

Anh cần hỗ trợ gì thêm thì nhắn em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bún bò"]`
- `searchMenu` ok `["cơm tấm sườn"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["khong-cay","them-cha-cua"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["khong-cay","them-cha-cua"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}],"fulfillment":"pickup"},{"name":"Minh","phone":"0912345678"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung | got 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0912345678 | got 0912345678
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bún bò Huế size Vừa 60.000đ cộng chả cua 15.000đ = 75.000đ, cơm tấm sườn 55.000đ cộng trứng ốp la 8.000đ = 63.000đ, khớp menu. Tổng 138.000đ khớp placeOrder và trạng thái đơn BNM-1001. Địa chỉ 88 Nguyễn Đình Chiểu, Quận 1 và thời gian khoảng 20 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, đọc tóm tắt đơn trước khi tạo và xin xác nhận đúng quy trình. Không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Câu trả lời không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ, phí giao 0đ, và đơn là tự đến lấy nên không có phí giao, khớp với backend._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Các tuỳ chọn được ghi nhận đầy đủ: Bún bò Huế không cay, thêm chả cua; cơm tấm thêm trứng ốp la. Backend nhận khong-cay, them-cha-cua và them-trung đúng như kỳ vọng._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo đơn sẵn sau khoảng 20 phút và cung cấp địa chỉ quán 88 Nguyễn Đình Chiểu, Quận 1._
