# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(4472 ms)_: Dạ em đã báo giá đơn của anh/chị ạ:
1. Bún bò Huế, size M, không cay, thêm chả cua: 1 phần, 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 1 phần, 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 138.000đ, thanh toán tiền mặt tại quán.

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Sau đó anh/chị xác nhận giúp em "đúng rồi" hoặc "ok đặt đi" nhé. Đơn sẽ sẵn sau khoảng 20 phút.

**[2] Khách:** Dạ tên mình là Minh, số điện thoại 0912345678 nha bạn. Đúng rồi, đặt giúp mình nha!

**[2] Agent** _(3378 ms)_: Dạ đơn của anh Minh đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
1. Bún bò Huế, size M, không cay, thêm chả cua: 1 phần, 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 1 phần, 63.000đ
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Thời gian nhận dự kiến: khoảng 20 phút.

Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Nếu cần hỗ trợ, anh có thể gọi hotline 028 3812 3456. Cảm ơn anh Minh đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bún bò Huế size M 60.000đ + chả cua 15.000đ + không cay 0đ = 75.000đ; Cơm tấm 55.000đ + trứng ốp la 8.000đ = 63.000đ; tổng 138.000đ khớp quoteOrder và placeOrder. Thời gian 20 phút, địa chỉ và hotline đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp; xác nhận lại tóm tắt đơn là cần thiết trước khi đặt. Chỉ hơi dài do nhắc thêm địa chỉ và hotline không bắt buộc, nhưng không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin khách cần biết._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ và ghi rõ phí giao 0đ (tự đến lấy), khớp backend._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Tóm tắt và xác nhận đơn đều ghi đúng 'không cay', 'thêm chả cua' cho bún bò và 'thêm trứng ốp la' cho cơm tấm, khớp đơn gửi backend._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo thời gian nhận dự kiến khoảng 20 phút và nêu địa chỉ quán 88 Nguyễn Đình Chiểu._
