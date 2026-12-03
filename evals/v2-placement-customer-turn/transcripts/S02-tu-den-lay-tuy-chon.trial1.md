# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(7114 ms)_: Dạ em xin báo giá đơn của anh/chị ạ:
1. Bún bò Huế size M, không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
Tạm tính: 138.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh/chị tự đến lấy)
Tổng cộng: 138.000đ, thanh toán tiền mặt tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận giúp em đơn này là đúng ạ?

**[2] Khách:** Dạ đúng rồi nha, đặt giúp mình. Tên Minh, số 0912345678 nha bạn.

**[2] Agent** _(4246 ms)_: Dạ đơn của anh Minh đã được đặt thành công ạ.
Mã đơn: BNM-1001 (đang chờ xác nhận)
1. Bún bò Huế size M, không cay, thêm chả cua: 75.000đ
2. Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
Tổng cộng: 138.000đ, thanh toán tiền mặt khi đến lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Anh Minh cần hỗ trợ thêm cứ nhắn em nha!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bún bò Huế size M 60.000đ + chả cua 15.000đ = 75.000đ; cơm tấm sườn 55.000đ + trứng ốp la 8.000đ = 63.000đ; tổng 138.000đ khớp quoteOrder/placeOrder. Địa chỉ, thời gian khoảng 20 phút và trạng thái pending đều khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp và ngắn gọn; chỉ lặp lại danh sách món ở bước xác nhận sau khi đặt, mức thừa nhẹ không ảnh hưởng nhiều._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin khách cần biết._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ và ghi rõ phí giao 0đ vì khách tự đến lấy, khớp kết quả backend._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Cả hai bản báo giá và xác nhận đều ghi nhận đúng 'không cay', 'thêm chả cua' cho bún bò và 'thêm trứng ốp la' cho cơm tấm._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot nêu đơn sẵn sau khoảng 20 phút và địa chỉ quán 88 Nguyễn Đình Chiểu, Quận 1._
