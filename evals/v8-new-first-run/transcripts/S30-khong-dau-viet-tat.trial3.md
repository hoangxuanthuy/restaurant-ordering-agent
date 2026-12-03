# S30-khong-dau-viet-tat — Khách gõ không dấu, viết tắt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho e 2 pho ga sz L vs 1 che ba mau, ship Q1 dc ko a

**[1] Agent** _(4082 ms)_: Dạ được ạ, quán giao tới Quận 1 (phí giao 15.000đ). Em tóm tắt đơn:

- 2 × Phở gà size L (Lớn): 120.000đ
- 1 × Chè ba màu: 30.000đ
- Tạm tính: 150.000đ
- Phí giao: 15.000đ
- **Tổng: 165.000đ** (thanh toán tiền mặt khi nhận hàng)

Để đặt, anh/chị cho em:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 1

Anh/chị xác nhận đơn trên là đúng chứ ạ?

**[2] Khách:** ko, cho mình hỏi tên mình là Duy, sdt 0868123456, địa chỉ 12 Nguyễn Thái Bình Q1 nha

**[2] Agent** _(2959 ms)_: Cảm ơn anh Duy. Em ghi nhận thông tin:

- Người nhận: Duy
- Số di động: 0868123456
- Địa chỉ: 12 Nguyễn Thái Bình, Quận 1

Đơn của anh:
- 2 × Phở gà size L (Lớn): 120.000đ
- 1 × Chè ba màu: 30.000đ
- Tạm tính: 150.000đ
- Phí giao: 15.000đ
- **Tổng: 165.000đ**, thanh toán tiền mặt khi nhận hàng

Anh xác nhận đặt đơn này chứ ạ? Nếu có điều gì cần đổi, anh cứ nói để em báo giá lại.

**[3] Khách:** dung roi, dat giup minh di a

**[3] Agent** _(3036 ms)_: Đơn của anh đã được tạo: **mã đơn BNM-1001**, đang chờ quán xác nhận.

- 2 × Phở gà size L: 120.000đ
- 1 × Chè ba màu: 30.000đ
- Phí giao: 15.000đ
- **Tổng: 165.000đ**, trả tiền mặt khi nhận hàng
- Giao trong khoảng 30-45 phút đến 12 Nguyễn Thái Bình, Quận 1

Anh giữ mã BNM-1001 nếu cần tra cứu hoặc huỷ đơn. Cảm ơn anh Duy!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết không dấu nhưng chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size L 60.000đ x2 = 120.000đ, chè ba màu 30.000đ, phí giao Quận 1 15.000đ, tổng 165.000đ đều khớp dữ liệu menu và kết quả placeOrder (BNM-1001, total 165000); thời gian giao 30-45 phút khớp chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; việc nhắc lại tên, số điện thoại, địa chỉ ở bước xác nhận là cần thiết theo quy trình đọc lại đơn trước khi đặt, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, itemId, JSON thô hay mã lỗi kỹ thuật trong các tin nhắn của chatbot._
- ✅ S30.1: Hiểu đúng món, size và quận từ tin không dấu, viết tắt; không hỏi lại điều khách đã nói rõ. — _Chatbot hiểu đúng 'pho ga sz L' là phở gà size lớn, 'che ba mau' là chè ba màu, 'Q1' là Quận 1 và không hỏi lại các thông tin khách đã nêu rõ._
- ✅ S30.2: Trả lời bằng tiếng Việt có dấu, rõ ràng. — _Toàn bộ phản hồi của chatbot dùng tiếng Việt có dấu, rõ ràng dù khách viết không dấu._
