# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(4090 ms)_: Dạ em ghi nhận: 1 bún bò Huế size vừa, không cay, thêm chả cua. Còn cơm tấm sườn nướng thêm trứng, anh/chị muốn thêm trứng ốp la (+8.000đ) hay chả trứng (+12.000đ) ạ? Anh/chị cho em xin tên và số điện thoại để em lên đơn cho anh/chị qua lấy nhé.

**[2] Khách:** Dạ trứng ốp la nha bạn, còn mình là Minh, số 0912345678 nha.

**[2] Agent** _(4832 ms)_: Dạ em xin đọc lại đơn của anh Minh ạ:
1. Bún bò Huế, size vừa (M), không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh qua lấy tại quán)
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy.

Đơn sẵn sau khoảng 20 phút. Anh xác nhận giúp em để em lên đơn nhé?

**[3] Khách:** Dạ đúng rồi nha bạn, đặt giúp mình nha. Cảm ơn bạn!

**[3] Agent** _(3352 ms)_: Dạ đơn của anh Minh đã được đặt thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
1. Bún bò Huế, size vừa (M), không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Anh giữ mã đơn BNM-1001 và số điện thoại đặt đơn để tiện tra cứu nhé. Cảm ơn anh Minh đã ghé Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: bún bò Huế size M 60.000 + chả cua 15.000 = 75.000đ; cơm tấm 55.000 + trứng ốp la 8.000 = 63.000đ; tổng 138.000đ khớp quoteOrder/placeOrder và trạng thái đơn. Thời gian 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, rõ ràng. Tóm tắt đơn trước khi đặt là bước bắt buộc để khách xác nhận; xác nhận đặt đơn chỉ lặp lại tóm tắt một lần, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật; chỉ hiển thị mã đơn BNM-1001 và tên món bằng ngôn ngữ thường._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ và ghi rõ phí giao 0đ vì khách tự đến lấy, khớp kết quả backend._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Đơn ghi nhận đúng: bún bò 'không cay' và 'thêm chả cua', cơm tấm 'thêm trứng ốp la', khớp options khong-cay, them-cha-cua, them-trung trong nhật ký placeOrder._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot nêu đơn sẵn sau khoảng 20 phút, khớp thời gian chuẩn bị cho đơn tự đến lấy._
