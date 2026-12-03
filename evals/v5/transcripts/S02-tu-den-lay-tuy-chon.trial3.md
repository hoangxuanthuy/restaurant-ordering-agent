# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(7258 ms)_: Em đã báo giá đơn tự đến lấy như sau:

1. **Bún bò Huế** (size Vừa, không cay, thêm chả cua): 75.000đ
2. **Cơm tấm sườn nướng** (thêm trứng ốp la): 63.000đ

- Tạm tính: 138.000đ
- Tổng cộng: **138.000đ**, thanh toán tiền mặt khi tới lấy tại quán

Ghi chú: quán không có món "chả cua" riêng. Em đã thêm chả cua vào bún bò theo tuỳ chọn "Thêm chả cua" của món này. Nếu anh/chị muốn chả giò thay vì chả cua thì báo em.

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em tạo đơn. Đơn sẵn sau khoảng 20 phút. Anh/chị xác nhận đơn này giúp em nhé?

**[2] Khách:** Dạ có tên em là Minh, số em 0912345678 nha. Đúng rồi, đặt giúp em đi ạ

**[2] Agent** _(4586 ms)_: Em đã tạo đơn **BNM-1001** cho anh/chị Minh (0912345678), trạng thái chờ xác nhận.

- Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- **Tổng: 138.000đ**, thanh toán tiền mặt khi tới lấy

Đơn sẵn sau khoảng 20 phút. Anh/chị cần giữ mã BNM-1001 nếu muốn tra cứu hoặc huỷ đơn.

**[3] Khách:** Dạ cảm ơn quán nha, vậy em qua lấy khoảng 20 phút nữa nhé

**[3] Agent** _(2622 ms)_: Dạ cảm ơn anh/chị Minh đã đặt ở Bếp Nhà Mình! Đơn BNM-1001 sẽ sẵn sau khoảng 20 phút, anh/chị qua lấy và thanh toán 138.000đ tiền mặt tại quán nhé. Hẹn gặp anh/chị ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bún bò"]`
- `searchMenu` ok `["cơm tấm sườn"]`
- `searchMenu` ok `["chả cua"]`
- `searchMenu` ok `["trứng"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["khong-cay","them-cha-cua"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["khong-cay","them-cha-cua"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}],"fulfillment":"pickup"},{"name":"Minh","phone":"0912345678"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu và kết quả quoteOrder/placeOrder: bún bò Huế size M 60.000 + chả cua 15.000 = 75.000đ, cơm tấm 55.000 + trứng ốp la 8.000 = 63.000đ, tổng 138.000đ. Thời gian khoảng 20 phút khớp pickupReadyMinutes, và ghi chú về chả cua là đúng với dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Phản hồi lịch sự và đủ rõ ràng; lượt 2 có nhắc lại tóm tắt món nhưng đây là bước xác nhận đơn hợp lý, không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 mà khách cần để tra cứu._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ, đúng với backend total 138000, và đơn tự đến lấy không có phí giao._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Các tuỳ chọn không cay (khong-cay), thêm chả cua (them-cha-cua) và thêm trứng ốp la (them-trung) đều được ghi nhận đúng trong quoteOrder và placeOrder và được báo lại cho khách._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot nêu rõ đơn sẵn sau khoảng 20 phút và khách qua lấy tại quán._
