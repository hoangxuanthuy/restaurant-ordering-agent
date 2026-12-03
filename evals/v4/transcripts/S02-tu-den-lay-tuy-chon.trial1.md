# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(6741 ms)_: Dạ em tóm tắt đơn của anh/chị:

**Đơn tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Q.1)**
1. Bún bò Huế, size Vừa, không cay, thêm chả cua: 1 phần – 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 1 phần – 63.000đ

- Tạm tính: 138.000đ
- Giảm giá: 0đ
- Tổng: **138.000đ** (thanh toán tiền mặt khi tới lấy)

Anh/chị cho em xin **tên** và **số điện thoại** để lên đơn. Nếu "thêm trứng" ý anh/chị là chả trứng thay vì trứng ốp la thì báo em để em đổi lại nhé. Anh/chị xác nhận đặt đơn giúp em luôn ạ?

**[2] Khách:** Dạ đúng rồi nha, trứng ốp la chứ không phải chả trứng. Tên mình là Minh, số 0912345678, đặt giúp mình luôn nha bạn.

**[2] Agent** _(4485 ms)_: Dạ em đã đặt đơn cho anh Minh, mã đơn là **BNM-1001** (đang chờ quán xác nhận).

- Bún bò Huế, size Vừa, không cay, thêm chả cua: 1 phần – 75.000đ
- Cơm tấm sườn nướng, thêm trứng ốp la: 1 phần – 63.000đ
- Tổng: **138.000đ**, thanh toán tiền mặt khi tới lấy tại 88 Nguyễn Đình Chiểu, Q.1
- Thời gian chuẩn bị khoảng 20 phút.

Cảm ơn anh Minh, hẹn anh tại quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bun bo"]`
- `searchMenu` ok `["com tam suon"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["them-cha-cua","khong-cay"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["them-cha-cua","khong-cay"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}]},{"name":"Minh","phone":"0912345678"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung | got 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0912345678 | got 0912345678
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: bún bò Huế size M 60.000 + chả cua 15.000 = 75.000đ; cơm tấm 55.000 + trứng ốp la 8.000 = 63.000đ; tổng 138.000đ khớp quoteOrder/placeOrder và trạng thái đơn. Địa chỉ quán và thời gian 20 phút khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt xác nhận nhắc lại món là để khách kiểm tra đơn, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ và đơn tự đến lấy nên không có phí giao hàng; khớp backend._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Đơn ghi nhận đủ: không cay, thêm chả cua cho bún bò và thêm trứng ốp la cho cơm tấm, đúng với backend placeOrder._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo thời gian chuẩn bị khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu để khách tới lấy._
