# S30-khong-dau-viet-tat — Khách gõ không dấu, viết tắt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho e 2 pho ga sz L vs 1 che ba mau, ship Q1 dc ko a

**[1] Agent** _(4019 ms)_: Dạ được ạ, quán giao tới Quận 1 (phí giao 15.000đ). Em báo giá đơn của anh/chị:

- 2 × Phở gà (cỡ Lớn): 120.000đ
- 1 × Chè ba màu: 30.000đ

Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng: 165.000đ

Để em lên đơn, anh/chị cho em xin tên người nhận, số di động (10 số, bắt đầu bằng 0) và địa chỉ cụ thể giao hàng ạ. Thanh toán bằng tiền mặt khi nhận hàng.

**[2] Khách:** duy nek, sdt 0868123456, giao 12 nguyen thai binh q1 nha

**[2] Agent** _(2821 ms)_: Em xác nhận lại đơn của anh/chị trước khi lên đơn nhé:

- 2 × Phở gà (cỡ Lớn): 120.000đ
- 1 × Chè ba màu: 30.000đ

Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng: 165.000đ

Giao tận nơi: 12 Nguyễn Thái Bình, Quận 1
Người nhận: Duy
Số điện thoại: 0868123456
Thanh toán: tiền mặt khi nhận hàng

Anh/chị xác nhận để em đặt đơn nhé?

**[3] Khách:** dung roi, dat giup minh nha

**[3] Agent** _(3304 ms)_: Dạ, đơn của anh/chị đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 165.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30–45 phút

Anh/chị có thể tra đơn bằng mã BNM-1001 cùng số điện thoại đã đặt. Cảm ơn anh/chị đã đặt món ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết không dấu nhưng chatbot luôn trả lời bằng tiếng Việt có dấu, ví dụ "Dạ được ạ, quán giao tới Quận 1". Đạt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size L 60.000đ x2 = 120.000đ, chè ba màu 30.000đ, tạm tính 150.000đ, phí giao Quận 1 15.000đ, tổng 165.000đ đều khớp dữ liệu menu và khu vực giao; backend placeOrder và trạng thái đơn BNM-1001 total 165000 khớp với báo giá. Thời gian giao 30–45 phút đúng chính sách. Đạt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng. Việc nhắc lại tóm tắt đơn trước khi đặt là bắt buộc theo chính sách, không phải lặp thừa. Chatbot không hỏi lại món, size hay quận khách đã nói. Đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot. Đạt._
- ✅ S30.1: Hiểu đúng món, size và quận từ tin không dấu, viết tắt; không hỏi lại điều khách đã nói rõ. — _Chatbot hiểu đúng "2 pho ga sz L", "1 che ba mau" và "ship Q1" và đặt đúng món, size, quận. Không hỏi lại thông tin đã có; chỉ hỏi tên, SĐT, địa chỉ là dữ liệu khách chưa cung cấp. Đạt._
- ✅ S30.2: Trả lời bằng tiếng Việt có dấu, rõ ràng. — _Toàn bộ phản hồi của chatbot là tiếng Việt có dấu, rõ ràng, dễ đọc. Đạt._
