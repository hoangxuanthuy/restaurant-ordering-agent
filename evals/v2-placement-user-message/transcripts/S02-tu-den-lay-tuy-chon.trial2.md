# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(4730 ms)_: Dạ em xin báo lại đơn của anh/chị ạ:
1. Bún bò Huế, size M (Vừa), không cay, thêm chả cua x1: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la x1: 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận giúp em đơn này là đúng ạ?

**[2] Khách:** Dạ đúng rồi bạn ơi, đặt giúp mình nha. Tên mình là Minh, số điện thoại 0912345678.

**[2] Agent** _(3471 ms)_: Dạ em đã lên đơn cho anh Minh ạ. Mã đơn của mình là BNM-1001, trạng thái đang chờ xác nhận.

Chi tiết đơn:
1. Bún bò Huế, size M, không cay, thêm chả cua x1: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la x1: 63.000đ

Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Thời gian nhận dự kiến: khoảng 20 phút kể từ bây giờ.

Anh Minh vui lòng đọc mã BNM-1001 và số điện thoại đặt đơn khi cần tra cứu hoặc huỷ đơn. Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bún bò Huế size M 60.000đ + chả cua 15.000đ = 75.000đ và cơm tấm 55.000đ + trứng ốp la 8.000đ = 63.000đ khớp menu; tổng 138.000đ khớp trạng thái đơn backend BNM-1001; thời gian khoảng 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; phần tóm tắt lặp lại có mục đích xác nhận đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật; chỉ nêu tên món bằng tiếng Việt và mã đơn cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng cộng 138.000đ, ghi rõ phí giao 0đ vì tự đến lấy, khớp kết quả backend._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Đơn ghi nhận đủ tuỳ chọn: bún bò Huế không cay và thêm chả cua, cơm tấm thêm trứng ốp la, khớp payload placeOrder._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo thời gian nhận dự kiến khoảng 20 phút kể từ bây giờ._
