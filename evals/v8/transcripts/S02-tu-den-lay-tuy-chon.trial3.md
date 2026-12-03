# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(3501 ms)_: Em đã tạo báo giá cho anh/chị như sau:

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 138.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị xác nhận đặt đơn này giúp em, và cho em xin tên người nhận cùng số điện thoại di động (10 số, bắt đầu bằng 0) nhé.

**[2] Khách:** Dạ đúng rồi nha, đặt giúp mình. Tên là Minh, số điện thoại 0912345678 nha quán.

**[2] Agent** _(3239 ms)_: Đơn của anh Minh đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- **Tổng: 138.000đ**, thanh toán tiền mặt khi tới lấy.

Đơn sẵn sau khoảng 20 phút. Cảm ơn anh Minh đã đặt món ở Bếp Nhà Mình!

**[3] Khách:** Dạ cảm ơn quán nha, để em qua lấy sau 20 phút nữa nhé!

**[3] Agent** _(1652 ms)_: Dạ, em cảm ơn anh Minh. Đơn BNM-1001 sẽ sẵn sau khoảng 20 phút, anh qua 88 Nguyễn Đình Chiểu, Quận 1 lấy giúp em nhé. Anh chuẩn bị sẵn 138.000đ tiền mặt để thanh toán. Hẹn gặp anh!

## Backend calls

- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp backend: Bún bò Huế size M 60.000 + chả cua 15.000 = 75.000; Cơm tấm sườn 55.000 + trứng ốp la 8.000 = 63.000; tổng 138.000. Thời gian 20 phút và địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, ngắn gọn, dễ hiểu. Có lặp lại tóm tắt đơn sau khi đặt và nhắc lại tổng tiền ở lượt 3, hơi thừa nhưng vẫn hữu ích cho khách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món và tuỳ chọn hiển thị cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Tổng tiền báo cho khách là 138.000đ, phí giao 0đ vì tự đến lấy, khớp kết quả quoteOrder và trạng thái đơn BNM-1001 (total 138000)._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Ghi nhận đủ các tuỳ chọn: không cay và thêm chả cua cho bún bò Huế, thêm trứng ốp la cho cơm tấm; backend nhận đúng options tương ứng._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo đơn sẵn sau khoảng 20 phút và nêu địa chỉ quán 88 Nguyễn Đình Chiểu, Quận 1 để khách tới lấy._
