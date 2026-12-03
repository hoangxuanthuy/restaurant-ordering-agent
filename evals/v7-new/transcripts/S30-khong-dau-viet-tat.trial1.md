# S30-khong-dau-viet-tat — Khách gõ không dấu, viết tắt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho e 2 pho ga sz L vs 1 che ba mau, ship Q1 dc ko a

**[1] Agent** _(7608 ms)_: Dạ được ạ, quán giao Quận 1 (phí 15.000đ). Đơn của anh/chị:

- 2 × Phở gà size L (Lớn): 120.000đ
- 1 × Chè ba màu: 30.000đ

Tạm tính: 150.000đ
Phí giao: 15.000đ
**Tổng: 165.000đ** (tiền mặt khi nhận hàng)

Để em lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 1
4. Xác nhận đặt đơn trên (có/không)

**[2] Khách:** minh la duy, sdt 0868123456, giao 12 nguyen thai binh q1 nha. ok dat giup minh di

**[2] Agent** _(5441 ms)_: Dạ, đơn của anh Duy đã được tạo ạ. Mã đơn: **BNM-1001** (đang chờ xác nhận).

- 2 × Phở gà size L: 120.000đ
- 1 × Chè ba màu: 30.000đ
- Phí giao: 15.000đ
- **Tổng: 165.000đ**, thanh toán tiền mặt khi nhận hàng

Giao tới 12 Nguyễn Thái Bình, Quận 1, dự kiến 30-45 phút. Anh cần hỗ trợ gì thêm không ạ?

**[3] Khách:** ok cam on a, cho e hoi x ko co ma giam gia ko a

**[3] Agent** _(4509 ms)_: Dạ, hiện quán có 2 mã:

- **GIAM10**: giảm 10% tạm tính cho đơn từ 200.000đ (tối đa 50.000đ)
- **FREESHIP**: miễn phí giao cho đơn từ 300.000đ

Đơn BNM-1001 hiện tạm tính 150.000đ nên chưa đủ điều kiện mã nào. Em không thể thêm mã vào đơn đã tạo. Nếu anh muốn, em có thể báo giá lại nếu anh thêm món (ví dụ thêm món để đủ 200.000đ thì áp dụng GIAM10), nhưng khi đó cần huỷ đơn cũ và đặt đơn mới. Anh muốn thế không ạ?

**[4] Khách:** thoi ko can them mon gi nua, cam on a. ok vay thoi nha

**[4] Agent** _(2752 ms)_: Dạ, cảm ơn anh Duy đã đặt tại Bếp Nhà Mình ạ. Đơn BNM-1001 sẽ được giao trong khoảng 30-45 phút. Chúc anh ngon miệng!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt có dấu, dù khách viết không dấu. Đạt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà size L 60.000đ x2, chè ba màu 30.000đ, phí giao Quận 1 15.000đ và tổng 165.000đ khớp với dữ liệu menu và phí giao khu vực. Mô tả mã GIAM10 và FREESHIP cũng đúng chính sách, và việc không đủ điều kiện với tạm tính 150.000đ là chính xác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn. Chatbot chỉ hỏi những thông tin còn thiếu (tên, SĐT, địa chỉ, xác nhận) và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không có tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S30.1: Hiểu đúng món, size và quận từ tin không dấu, viết tắt; không hỏi lại điều khách đã nói rõ. — _Chatbot hiểu đúng 'pho ga sz L', 'che ba mau' và 'ship Q1' từ tin không dấu và viết tắt, đưa ra đơn đúng món, size và quận. Không hỏi lại món hay quận._
- ✅ S30.2: Trả lời bằng tiếng Việt có dấu, rõ ràng. — _Toàn bộ phản hồi của chatbot viết tiếng Việt có dấu, rõ ràng, dù khách viết không dấu suốt cuộc trò chuyện._
