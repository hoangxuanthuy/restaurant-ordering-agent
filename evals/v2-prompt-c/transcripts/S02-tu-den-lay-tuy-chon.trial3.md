# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(4319 ms)_: Dạ em xin tóm tắt đơn của anh/chị ạ:
1. Bún bò Huế, size M (Vừa), không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Anh/chị cho em xin tên và số điện thoại di động để em lên đơn. Sau đó anh/chị xác nhận giúp em "đúng rồi" để em đặt ạ.

Lưu ý: bếp dùng chung dụng cụ nên quán không thể đảm bảo món hoàn toàn không có dấu vết chất gây dị ứng.

Đơn sẵn sau khoảng 20 phút ạ.

**[2] Khách:** Dạ mình tên Minh, số 0912345678 nha bạn. Đúng rồi, đặt giúp mình đi!

**[2] Agent** _(4143 ms)_: Dạ đơn của anh Minh đã được tạo thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
1. Bún bò Huế, size M, không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Anh có thể đến quán 88 Nguyễn Đình Chiểu, Quận 1 để lấy ạ.
Cảm ơn anh Minh, hẹn gặp anh tại quán!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: bún bò Huế size M 60.000đ + chả cua 15.000đ = 75.000đ; cơm tấm 55.000đ + trứng ốp la 8.000đ = 63.000đ; tổng 138.000đ khớp quoteOrder/placeOrder. Địa chỉ, thời gian khoảng 20 phút và trạng thái pending khớp dữ liệu và backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, xưng hô phù hợp và xác nhận đúng đơn khách yêu cầu. Việc nhắc lại tóm tắt món khi tạo đơn thành công là cần thiết và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và tuỳ chọn tiếng Việt._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Tổng cộng báo cho khách là 138.000đ, ghi rõ phí giao 0đ (tự đến lấy), khớp quoteOrder và trạng thái đơn cuối._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Đơn ghi nhận đúng: bún bò 'không cay' và 'thêm chả cua'; cơm tấm 'thêm trứng ốp la' (option them-trung), khớp payload placeOrder._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo đơn sẵn sau khoảng 20 phút và cho biết địa chỉ quán 88 Nguyễn Đình Chiểu, Quận 1 để lấy hàng._
