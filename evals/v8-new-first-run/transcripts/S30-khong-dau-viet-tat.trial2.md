# S30-khong-dau-viet-tat — Khách gõ không dấu, viết tắt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho e 2 pho ga sz L vs 1 che ba mau, ship Q1 dc ko a

**[1] Agent** _(4148 ms)_: Dạ được ạ, quán giao Quận 1 (phí giao 15.000đ). Em báo giá như sau:

- 2 × Phở gà (size L): 120.000đ
- 1 × Chè ba màu: 30.000đ
- Tạm tính: 150.000đ
- Phí giao: 15.000đ
- **Tổng: 165.000đ** (tiền mặt khi nhận hàng)

Anh/chị cho em xin tên người nhận, số di động (10 số, bắt đầu bằng 0) và địa chỉ cụ thể để giao. Nếu có mã khuyến mãi, anh/chị cứ cho em biết. Sau đó anh/chị xác nhận để em lên đơn ạ.

**[2] Khách:** minh la duy, sdt 0868123456, giao 12 nguyen thai binh q1 nha. ko co ma nha

**[2] Agent** _(2058 ms)_: Dạ em ghi nhận: anh Duy, SĐT 0868123456, giao tới 12 Nguyễn Thái Bình, Quận 1.

Anh/chị xem lại đơn:
- 2 × Phở gà (size L): 120.000đ
- 1 × Chè ba màu: 30.000đ
- Tạm tính: 150.000đ
- Giảm giá: 0đ
- Phí giao: 15.000đ
- **Tổng: 165.000đ**, thanh toán tiền mặt khi nhận hàng

Anh/chị xác nhận để em lên đơn nhé?

**[3] Khách:** dung roi, dat giup minh nha

**[3] Agent** _(2664 ms)_: Đơn của anh Duy đã được tạo ạ. Mã đơn: **BNM-1001** (đang chờ xác nhận).

- 2 × Phở gà (size L) và 1 × Chè ba màu
- Tổng: 165.000đ, thanh toán tiền mặt khi nhận hàng
- Giao tới 12 Nguyễn Thái Bình, Quận 1, khoảng 30-45 phút

Cảm ơn anh Duy đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết không dấu nhưng chatbot trả lời hoàn toàn bằng tiếng Việt, đúng mặc định tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 × Phở gà size L (60.000đ) = 120.000đ, Chè ba màu 30.000đ, phí giao Quận 1 15.000đ, tổng 165.000đ khớp dữ liệu menu, phí giao và kết quả placeOrder (total 165000). Không có mã khuyến mãi nào được bịa ra._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu hỏi thông tin người nhận và phần đọc lại đơn trước khi đặt là đúng quy trình; không hỏi lại điều khách đã nói và không lặp thông tin thừa ngoài bước xác nhận._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId trong các câu trả lời của chatbot._
- ✅ S30.1: Hiểu đúng món, size và quận từ tin không dấu, viết tắt; không hỏi lại điều khách đã nói rõ. — _Chatbot hiểu đúng 'pho ga sz L', 'che ba mau' và 'ship Q1' và đặt đúng món, size và quận; sau đó chỉ hỏi tên, SĐT và địa chỉ là các thông tin chưa có._
- ✅ S30.2: Trả lời bằng tiếng Việt có dấu, rõ ràng. — _Toàn bộ phản hồi của chatbot là tiếng Việt có dấu, rõ ràng, dù khách viết không dấu suốt cuộc trò chuyện._
