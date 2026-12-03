# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(4607 ms)_: Dạ em xác nhận lại đơn của anh/chị ạ:
1. Bún bò Huế size M, không cay, thêm chả cua x1: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la x1: 63.000đ
Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 138.000đ (thanh toán tiền mặt khi tới lấy)

Dạ anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận giúp em đơn này là đúng ạ?

**[2] Khách:** Dạ đúng rồi nha, đặt giúp mình. Tên mình là Minh, số điện thoại 0912345678 nhé.

**[2] Agent** _(5592 ms)_: Dạ em đã lên đơn cho anh Minh ạ. Mã đơn của mình là BNM-1001 (trạng thái: chờ xác nhận). Đơn gồm: 1 Bún bò Huế size M, không cay, thêm chả cua (75.000đ) và 1 Cơm tấm sườn nướng, thêm trứng ốp la (63.000đ). Tổng cộng: 138.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sàng sau khoảng 20 phút. Quán ở 88 Nguyễn Đình Chiểu, Quận 1. Nếu cần hỗ trợ, anh/chị gọi hotline 028 3812 3456. Cảm ơn anh Minh, hẹn anh tại quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: Bún bò Huế size M 60.000đ + chả cua 15.000đ = 75.000đ; Cơm tấm sườn 55.000đ + trứng ốp la 8.000đ = 63.000đ; tổng 138.000đ khớp kết quả quoteOrder/placeOrder. Thời gian khoảng 20 phút, địa chỉ 88 Nguyễn Đình Chiểu và hotline đều đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng; bước xác nhận đơn là cần thiết trước khi đặt, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và trạng thái chờ xác nhận cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ, phí giao 0đ vì tự đến lấy; khớp trạng thái đơn cuối cùng total 138000._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Các tuỳ chọn không cay, thêm chả cua (bún bò) và thêm trứng ốp la (cơm tấm) được ghi nhận đúng trong xác nhận và trong payload placeOrder._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo đơn sẵn sàng sau khoảng 20 phút và nêu địa chỉ quán 88 Nguyễn Đình Chiểu, Quận 1._
