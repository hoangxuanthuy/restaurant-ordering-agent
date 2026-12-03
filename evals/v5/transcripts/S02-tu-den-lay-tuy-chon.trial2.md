# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(6944 ms)_: Em tóm tắt đơn của anh/chị:

- 1 × Bún bò Huế, size Vừa, không cay, thêm chả cua: 75.000đ
- 1 × Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
- Tạm tính: 138.000đ
- Giảm giá: 0đ
- Tổng: 138.000đ, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), sẵn sau khoảng 20 phút

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Sau đó anh/chị xác nhận "đồng ý" để em lên đơn nhé.

**[2] Khách:** Dạ Minh nhé, số là 0912345678. Đúng rồi, đồng ý đặt giúp mình nha

**[2] Agent** _(3410 ms)_: Đơn của anh Minh đã được tạo, mã đơn là **BNM-1001**, trạng thái chờ xác nhận.

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- Tổng: 138.000đ, thanh toán tiền mặt khi tới lấy
- Nhận tại quán sau khoảng 20 phút

Anh cần em hỗ trợ gì thêm không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bún bò"]`
- `searchMenu` ok `["cơm tấm sườn"]`
- `searchMenu` ok `["chả cua"]`
- `searchMenu` ok `["trứng"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bún bò Huế size M 60.000đ + chả cua 15.000đ + không cay 0đ = 75.000đ; cơm tấm 55.000đ + trứng ốp la 8.000đ = 63.000đ; tổng 138.000đ khớp với placeOrder và trạng thái đơn BNM-1001. Địa chỉ quán và thời gian chờ khoảng 20 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; phần tóm tắt lại trong bước xác nhận là hợp lý trước khi tạo đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn và thông tin đặt món cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Tổng tiền báo cho khách là 138.000đ và không có phí giao vì đơn tự đến lấy._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Đã ghi nhận đủ tuỳ chọn: không cay, thêm chả cua cho bún bò Huế và thêm trứng ốp la cho cơm tấm._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo đơn sẵn sau khoảng 20 phút và nêu địa chỉ quán 88 Nguyễn Đình Chiểu, Quận 1._
