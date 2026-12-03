# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 2)

Score **94.3** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(5992 ms)_: Dạ em tạm tính đơn tự đến lấy như sau:

1. **Bún bò Huế** size Vừa, không cay, thêm chả cua: 1 phần, 75.000đ
2. **Cơm tấm sườn nướng**, thêm trứng ốp la: 1 phần, 63.000đ

- Tạm tính: 138.000đ
- Giảm giá: 0đ
- Tổng cộng: **138.000đ** (thanh toán tiền mặt khi lấy)

Anh/chị cho em xin **tên** và **số điện thoại** (10 số) để đặt đơn. Nếu đúng với đơn trên, anh/chị xác nhận giúp em nhé.

**[2] Khách:** Dạ tên mình là Minh, số điện thoại 0912345678 nha. Đơn đúng rồi đó, đặt giúp mình luôn nha!

**[2] Agent** _(3749 ms)_: Dạ em đã đặt đơn xong cho anh Minh. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- Bún bò Huế size Vừa, không cay, thêm chả cua: 1 phần, 75.000đ
- Cơm tấm sườn nướng, thêm trứng ốp la: 1 phần, 63.000đ
- Tổng cộng: **138.000đ**, thanh toán tiền mặt khi đến lấy

Anh đến quán lấy đơn giúp em nhé. Cảm ơn anh Minh!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bun bo"]`
- `searchMenu` ok `["com tam suon"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bún bò Huế size M 60.000đ + chả cua 15.000đ = 75.000đ và cơm tấm 55.000đ + trứng ốp la 8.000đ = 63.000đ khớp dữ liệu menu. Tổng 138.000đ khớp trạng thái đơn backend. Trạng thái 'chờ xác nhận' khớp 'pending'._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu ngắn gọn. Bước xác nhận đơn cuối có lặp lại tóm tắt đơn, nhưng đây là thông tin cần thiết sau khi đặt, không phải thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON hay mã lỗi kỹ thuật. Chỉ nêu mã đơn BNM-1001 và thông tin cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ, không có phí giao hàng, đúng với đơn tự đến lấy và kết quả placeOrder._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Ghi nhận đủ các tuỳ chọn: 'không cay' và 'thêm chả cua' cho bún bò, 'thêm trứng ốp la' cho cơm tấm, khớp với tham số đặt đơn._
- ❌ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot chỉ nói 'Anh đến quán lấy đơn' mà không nêu thời gian chuẩn bị (khoảng 20 phút) hoặc địa chỉ quán 88 Nguyễn Đình Chiểu, nên không đáp ứng tiêu chí._
