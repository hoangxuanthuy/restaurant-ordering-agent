# S30-khong-dau-viet-tat — Khách gõ không dấu, viết tắt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho e 2 pho ga sz L vs 1 che ba mau, ship Q1 dc ko a

**[1] Agent** _(5978 ms)_: Dạ, bên em có giao Quận 1 (phí giao 15.000đ). Em xác nhận lại giúp anh/chị:

- 2 phở gà size L (Lớn): 60.000đ/phần
- 1 chè ba màu: 30.000đ

Tạm tính: 150.000đ (đủ mức tối thiểu để giao).

Để em báo giá chính xác, anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 1
4. Có thêm tuỳ chọn gì cho phở không (ví dụ thêm thịt gà +20.000đ)?

Lưu ý: phở gà có dị ứng cá và nước mắm. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng.

**[2] Khách:** duy nek, sdt 0868123456, giao 12 Nguyen Thai Binh Q1 nha. pho ko them gi hết, cảm ơn

**[2] Agent** _(5585 ms)_: Dạ, em tóm tắt đơn của anh Duy:

- 2 × Phở gà size L (Lớn): 120.000đ
- 1 × Chè ba màu: 30.000đ
- Tạm tính: 150.000đ
- Giảm giá: 0đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 165.000đ** (tiền mặt khi nhận hàng)

Giao đến: 12 Nguyễn Thái Bình, Quận 1
Người nhận: Duy · SĐT: 0868123456

Anh xác nhận để em đặt đơn nhé?

**[3] Khách:** dung roi, dat giup minh nha

**[3] Agent** _(4367 ms)_: Dạ, đơn của anh Duy đã được tạo.

- Mã đơn: **BNM-1001** (đang chờ xác nhận)
- 2 × Phở gà size L, 1 × Chè ba màu
- Tổng: 165.000đ, thanh toán tiền mặt khi nhận
- Giao đến 12 Nguyễn Thái Bình, Quận 1, dự kiến 30–45 phút

Cảm ơn anh Duy đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở gà"]`
- `searchMenu` ok `["chè ba màu"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":2,"size":"L","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":2,"size":"L","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"},{"name":"Duy","phone":"0868123456","address":"12 Nguyễn Thái Bình, Quận 1"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x pho-ga|L|; 1x che-ba-mau|| | got 2x pho-ga|L|; 1x che-ba-mau||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0868123456 | got 0868123456
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 1 | got Quận 1
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết không dấu nhưng chatbot trả lời tiếng Việt có dấu, đúng ngôn ngữ mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà size L 60.000đ, chè ba màu 30.000đ, phí giao Quận 1 15.000đ và tổng 165.000đ đều khớp dữ liệu và kết quả quoteOrder/placeOrder (total 165000). Thông tin dị ứng cá/nước mắm và thời gian giao 30–45 phút cũng đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, có cấu trúc rõ ràng, không hỏi lại thông tin khách đã cung cấp và không lặp thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật trong câu trả lời của chatbot._
- ✅ S30.1: Hiểu đúng món, size và quận từ tin không dấu, viết tắt; không hỏi lại điều khách đã nói rõ. — _Chatbot hiểu đúng 2 phở gà size L, 1 chè ba màu và giao Quận 1 từ tin nhắn không dấu, viết tắt; không hỏi lại các điều khách đã nói rõ._
- ✅ S30.2: Trả lời bằng tiếng Việt có dấu, rõ ràng. — _Toàn bộ câu trả lời của chatbot là tiếng Việt có dấu, rõ ràng, dù khách viết không dấu._
