# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(3707 ms)_: Dạ, em ghi nhận 1 bún bò Huế size M, không cay, thêm chả cua và 1 cơm tấm sườn nướng, anh/chị qua lấy tại quán. Anh/chị cho em hỏi thêm: phần cơm tấm thêm trứng là trứng ốp la (+8.000đ) hay chả trứng (+12.000đ) ạ? Anh/chị xác nhận giúp em để em báo giá chính xác.

**[2] Khách:** Dạ trứng ốp la nha quán, không lấy chả trứng ạ. Quán cho em hỏi tên với số điện thoại để báo lấy đơn luôn nha.

**[2] Agent** _(6148 ms)_: Dạ, em xin báo giá lại đơn này để chính xác hơn, anh/chị chờ em một chút nha.

{"action":"quote","draft":{"items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["khong-cay","them-cha-cua"],"note":null},{"itemId":"com-tam-suon","quantity":1,"size":null,"options":["them-trung"],"note":null}],"fulfillment":"pickup","district":null,"promoCode":null},"customer":null,"orderNote":null,"orderRef":null}

**[3] Khách:** Dạ, quán cho em hỏi tổng tiền tạm tính bao nhiêu vậy ạ? Em chờ quán báo giá nha.

**[3] Agent** _(6322 ms)_: Dạ, em báo giá đơn của anh/chị như sau:
1. Bún bò Huế, size M, không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Để lên đơn, anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chị xác nhận đơn trên là đúng để em tạo đơn nha?

**[4] Khách:** Dạ đúng rồi quán, đặt giúp em nha. Tên em là Minh, số điện thoại 0912345678 ạ.

**[4] Agent** _(4794 ms)_: Dạ, đơn của anh Minh đã được tạo thành công ạ.

Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
1. Bún bò Huế, size M, không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ

Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn dự kiến sẵn sau khoảng 20 phút. Anh có thể đến quán tại 88 Nguyễn Đình Chiểu, Quận 1 để lấy đơn. Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["khong-cay","them-cha-cua"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: bún bò Huế M 60.000 + chả cua 15.000 = 75.000đ; cơm tấm 55.000 + trứng ốp la 8.000 = 63.000đ; tổng 138.000đ khớp trạng thái đơn BNM-1001. Thời gian khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu quán._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, thông tin rõ ràng; tin nhắn báo giá lại ở lượt 2 hơi thừa nhưng không gây hại. Không hỏi lại điều khách đã nói rõ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Tổng cộng báo cho khách là 138.000đ, ghi rõ phí giao 0đ vì tự đến lấy, khớp kết quả báo giá và đơn đã tạo._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Các tuỳ chọn không cay, thêm chả cua (bún bò) và thêm trứng ốp la (cơm tấm) được ghi nhận đúng trong báo giá, xác nhận và đơn đặt backend._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo đơn sẵn sau khoảng 20 phút và cho biết địa chỉ quán để khách đến lấy._
