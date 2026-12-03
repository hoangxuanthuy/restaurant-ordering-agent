# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(5106 ms)_: Dạ em ghi nhận 1 bún bò Huế size vừa, không cay, thêm chả cua và 1 cơm tấm sườn nướng ạ. Anh/chị cho em hỏi phần cơm tấm 'thêm trứng' là trứng ốp la hay chả trứng ạ? Anh/chị qua lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1, đơn sẽ sẵn sau khoảng 20 phút. Anh/chị cho em xin tên và số điện thoại để em lên đơn nha.

**[2] Khách:** Dạ trứng ốp la nha bạn. Tên mình là Minh, số điện thoại 0912345678 nhé.

**[2] Agent** _(5364 ms)_: Dạ em xin đọc lại đơn của anh Minh ạ:
1. Bún bò Huế, size vừa (M), không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy tại quán)
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy.
Đơn sẽ sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1. Anh xác nhận giúp em để em lên đơn nha ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nha bạn!

**[3] Agent** _(3628 ms)_: Dạ em đã đặt đơn thành công cho anh Minh ạ. Mã đơn của anh là BNM-1001, trạng thái đang chờ xác nhận.
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1. Anh giữ mã đơn và số điện thoại 0912345678 để tiện tra cứu khi cần nha. Cảm ơn anh đã ghé Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bún bò Huế size M 60.000 + chả cua 15.000 = 75.000đ và cơm tấm 55.000 + trứng ốp la 8.000 = 63.000đ, tổng 138.000đ khớp với đơn BNM-1001 (total 138000). Thời gian 20 phút và địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; câu hỏi làm rõ 'trứng ốp la hay chả trứng' là cần thiết vì khách chưa nói rõ. Phần đọc lại đơn và xác nhận đặt đơn gọn, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách tra cứu._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Tổng cộng 138.000đ được báo đúng ở cả bước xác nhận và sau khi đặt đơn; ghi rõ phí giao 0đ vì khách tự đến lấy, khớp kết quả placeOrder._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Đơn ghi nhận đủ: bún bò 'không cay' và 'thêm chả cua', cơm tấm 'thêm trứng ốp la'; backend đơn có options khong-cay, them-cha-cua và them-trung đúng như yêu cầu._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo đơn sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1, đúng với pickupReadyMinutes và địa chỉ quán._
