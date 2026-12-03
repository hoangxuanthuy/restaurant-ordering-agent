# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(3250 ms)_: Dạ em báo giá đơn tự đến lấy ạ:

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Tổng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Nếu đúng bản tóm tắt trên thì anh/chị xác nhận giúp em để em lên đơn.

**[2] Khách:** Dạ có mình là Minh nha, số mình 0912345678. Đúng hết rồi bạn, đặt giúp mình nha!

**[2] Agent** _(2727 ms)_: Dạ em đã đặt đơn xong ạ.

- Mã đơn: BNM-1001 (đang chờ xác nhận)
- Người nhận: Minh, 0912345678
- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua)
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la)
- Tổng: 138.000đ, tiền mặt khi tới lấy
- Sẵn sau khoảng 20 phút

Anh Minh ghé lấy sau khoảng 20 phút nha. Cảm ơn anh!

## Backend calls

- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bún bò Huế size Vừa 60.000đ + chả cua 15.000đ = 75.000đ; Cơm tấm 55.000đ + trứng ốp la 8.000đ = 63.000đ; tổng 138.000đ khớp placeOrder. Thời gian sẵn khoảng 20 phút khớp pickupReadyMinutes. Không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, rõ ràng. Không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại) và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món tiếng Việt và mã đơn BNM-1001._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Tổng tiền báo cho khách là 138.000đ, khớp backend (total 138000), không có phí giao vì đơn tự đến lấy._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Bản tóm tắt ghi rõ 'không cay' và 'thêm chả cua' cho bún bò, 'thêm trứng ốp la' cho cơm tấm, khớp đơn đã đặt._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo 'Đơn sẵn sau khoảng 20 phút' và nhắc khách ghé lấy sau khoảng 20 phút._
