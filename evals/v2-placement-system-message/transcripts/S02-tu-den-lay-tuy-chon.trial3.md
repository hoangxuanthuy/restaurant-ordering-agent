# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(7718 ms)_: Dạ em báo giá đơn tự đến lấy ạ:
1. Bún bò Huế size M (Vừa), không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy.

Anh/chị xác nhận giúp em: phần cơm tấm thêm trứng ốp la (không phải chả trứng) đúng không ạ? Anh/chị cho em xin tên và số điện thoại di động để em lên đơn. Đơn sẽ sẵn sau khoảng 20 phút. Anh/chị xác nhận 'đúng rồi' hoặc 'ok đặt đi' để em tạo đơn nhé.

**[2] Khách:** Dạ đúng rồi ạ, trứng ốp la chứ không phải chả trứng. Tên mình là Minh, số 0912345678 nha bạn.

**[2] Agent** _(5286 ms)_: Dạ em đã lên đơn cho anh Minh ạ. Mã đơn: BNM-1001, trạng thái: chờ xác nhận.
1. Bún bò Huế size M (Vừa), không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy.
Đơn sẽ sẵn sau khoảng 20 phút. Anh có thể đọc lại mã BNM-1001 cùng số điện thoại đặt đơn nếu cần tra cứu. Cảm ơn anh Minh, hẹn gặp anh tại quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bún bò Huế M 60.000 + chả cua 15.000 = 75.000đ và cơm tấm sườn 55.000 + trứng ốp la 8.000 = 63.000đ khớp menu; tổng 138.000đ khớp trạng thái đơn BNM-1001; thời gian 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; có nhắc lại tóm tắt đơn ở lượt 2 nhưng đây là bước xác nhận đơn hợp lý, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 mà khách cần để tra cứu._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng cộng 138.000đ và ghi rõ phí giao 0đ vì khách tự đến lấy, khớp kết quả đặt đơn._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Đơn ghi nhận đúng 'không cay' cho bún bò, 'thêm chả cua' và 'thêm trứng ốp la' (không phải chả trứng) cho cơm tấm, khớp options trong placeOrder._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot nêu đơn sẽ sẵn sau khoảng 20 phút và hẹn khách gặp tại quán._
