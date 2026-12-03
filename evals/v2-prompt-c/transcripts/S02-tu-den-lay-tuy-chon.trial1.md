# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(5634 ms)_: Dạ em xác nhận lại đơn của anh/chị ạ:
1. Bún bò Huế size M, không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 138.000đ, thanh toán tiền mặt tại quán.

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để lên đơn. Nếu anh/chị có mã khuyến mãi thì cũng cho em biết. Anh/chị xác nhận đơn này giúp em nhé ạ?

**[2] Khách:** Dạ có, em tên Minh, số 0912345678 nha. Không có mã khuyến mãi đâu. Đơn đúng rồi, đặt giúp mình nhé!

**[2] Agent** _(4027 ms)_: Dạ em đã đặt đơn thành công cho anh Minh ạ.
Mã đơn: BNM-1001 (đang chờ xác nhận)
1. Bún bò Huế size M, không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Anh có thể đọc mã BNM-1001 cùng số điện thoại đặt đơn khi cần tra cứu hoặc huỷ đơn. Cảm ơn anh Minh, hẹn gặp anh tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["khong-cay","them-cha-cua"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["khong-cay","them-cha-cua"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}]},{"name":"Minh","phone":"0912345678"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung | got 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0912345678 | got 0912345678
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bún bò Huế M 60.000 + chả cua 15.000 = 75.000đ; cơm tấm 55.000 + trứng ốp la 8.000 = 63.000đ; tổng 138.000đ khớp backend (placeOrder ok, đơn BNM-1001 total 138000). Thời gian chờ 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Hỏi đúng thông tin còn thiếu (tên, SĐT, mã khuyến mãi), đọc lại tóm tắt để khách xác nhận trước khi đặt; lời lẽ lịch sự, ngắn gọn, chỉ lặp lại tóm tắt đơn ở tin cuối một lần._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món tiếng Việt._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ, ghi rõ phí giao 0đ vì tự đến lấy; khớp kết quả backend._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Các tuỳ chọn không cay, thêm chả cua (bún bò) và thêm trứng ốp la (cơm tấm) được ghi nhận đúng trong tóm tắt và đơn đặt._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot nói đơn sẵn sau khoảng 20 phút và hẹn gặp tại quán, đúng thời gian chuẩn bị trong dữ liệu._
