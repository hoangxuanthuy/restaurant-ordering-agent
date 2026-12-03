# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **94.3** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(6175 ms)_: Dạ em lên đơn tự đến lấy như sau ạ:

1. **Bún bò Huế** size Vừa, không cay, thêm chả cua: 75.000đ
2. **Cơm tấm sườn nướng**, thêm trứng ốp la: 63.000đ

- Tạm tính: 138.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 138.000đ**, thanh toán tiền mặt

Anh/chị cho em xin tên và số điện thoại di động để em tạo đơn nhé. Nếu đúng như trên thì anh/chị xác nhận giúp em ạ.

**[2] Khách:** Dạ tên mình là Minh, số 0912345678 nha. Đơn vậy đúng rồi, đặt giúp mình nhé!

**[2] Agent** _(3720 ms)_: Dạ đơn của anh Minh đã được đặt ạ. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- Bún bò Huế size Vừa, không cay, thêm chả cua: 75.000đ
- Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
- **Tổng: 138.000đ**, thanh toán tiền mặt khi lấy hàng

Anh đến lấy tại quán giúp em ạ. Cảm ơn anh Minh!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bún bò Huế size M 60.000đ + chả cua 15.000đ = 75.000đ và cơm tấm 55.000đ + trứng ốp la 8.000đ = 63.000đ, khớp menu. Tổng 138.000đ khớp trạng thái đơn backend. Mã đơn BNM-1001 và trạng thái chờ xác nhận khớp kết quả placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, hỏi đúng thông tin còn thiếu (tên, số điện thoại) và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ dùng tên món và tuỳ chọn hiển thị cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ, ghi rõ phí giao 0đ (tự đến lấy), khớp placeOrder total 138000._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Cả hai lần tóm tắt đều ghi nhận không cay, thêm chả cua cho bún bò và thêm trứng ốp la cho cơm tấm; backend nhận đúng các tuỳ chọn này._
- ❌ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot chỉ nói khách 'đến lấy tại quán' nhưng không báo thời gian chuẩn bị (khoảng 20 phút) cũng không cung cấp địa chỉ quán 88 Nguyễn Đình Chiểu._
