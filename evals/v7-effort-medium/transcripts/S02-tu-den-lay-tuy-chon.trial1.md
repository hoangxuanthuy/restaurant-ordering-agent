# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(3935 ms)_: Em đã báo giá đơn của anh/chị:

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 138.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0) để em tạo đơn. Anh/chị xác nhận đúng bản tóm tắt này thì em đặt luôn nhé?

**[2] Khách:** Dạ tên mình là Minh, số là 0912345678 nha. Đúng rồi, đặt giúp mình luôn nhé, cảm ơn quán!

**[2] Agent** _(2796 ms)_: Đơn của anh Minh đã được tạo, mã đơn **BNM-1001** (đang chờ xác nhận).

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- **Tổng: 138.000đ**, trả tiền mặt khi tới lấy tại quán
- Sẵn sau khoảng 20 phút.

Cảm ơn anh Minh đã đặt món ở Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp backend: bún bò Huế size M 60.000 + chả cua 15.000 = 75.000đ; cơm tấm 55.000 + trứng ốp la 8.000 = 63.000đ; tổng 138.000đ. Thời gian sẵn khoảng 20 phút khớp dữ liệu pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Hội thoại lịch sự, rõ ràng; chỉ hỏi tên và số điện thoại một lần và không hỏi lại thông tin khách đã cung cấp. Phần xác nhận cuối có lặp lại tóm tắt món nhưng ngắn gọn, phù hợp để khách kiểm tra._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm/tool, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và tên món bằng tiếng Việt._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Tổng tiền báo cho khách là 138.000đ, ghi rõ phí giao 0đ (tự đến lấy), khớp quoteOrder và trạng thái đơn total 138000._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Bản tóm tắt ghi đúng 'không cay', 'thêm chả cua' cho bún bò Huế và 'thêm trứng ốp la' cho cơm tấm; backend nhận options khong-cay, them-cha-cua và them-trung._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo đơn sẵn sau khoảng 20 phút và khách chọn tự đến lấy tại quán, đáp ứng yêu cầu thông báo thời gian lấy hàng._
