# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(3447 ms)_: Dạ em lên đơn cho anh/chị như sau:

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ

Tạm tính: 138.000đ
Giảm giá: 0đ
Tổng: 138.000đ
Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút), thanh toán tiền mặt khi tới lấy.

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Sau đó anh/chị xác nhận "đồng ý" để em đặt đơn nhé.

**[2] Khách:** Dạ Minh nha, số của mình là 0912345678. Đồng ý đặt giúp mình nha quán!

**[2] Agent** _(2662 ms)_: Dạ em đã đặt đơn cho anh Minh, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Bún bò Huế (size Vừa, không cay, thêm chả cua): 75.000đ
- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- Tổng: 138.000đ, thanh toán tiền mặt khi tới lấy

Đơn sẽ sẵn sau khoảng 20 phút. Anh cần hỗ trợ gì thêm thì nhắn em nhé!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: Bún bò Huế size Vừa 60.000đ + thêm chả cua 15.000đ = 75.000đ; Cơm tấm 55.000đ + thêm trứng 8.000đ = 63.000đ; tổng 138.000đ khớp quoteOrder/placeOrder và trạng thái đơn. Thời gian sẵn khoảng 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, rõ ràng; chỉ hỏi tên và số điện thoại một lần và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và tên món bằng tiếng Việt._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ, tạm tính và tổng bằng nhau, không có phí giao vì đơn tự đến lấy; khớp kết quả backend._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Đơn ghi nhận đúng các tuỳ chọn: 'size Vừa, không cay, thêm chả cua' cho bún bò và 'thêm trứng ốp la' cho cơm tấm; placeOrder có khong-cay, them-cha-cua và them-trung._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo đơn sẵn sau khoảng 20 phút và thanh toán tiền mặt khi tới lấy tại quán._
