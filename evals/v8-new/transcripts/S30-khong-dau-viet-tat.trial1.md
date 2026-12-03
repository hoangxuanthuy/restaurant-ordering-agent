# S30-khong-dau-viet-tat — Khách gõ không dấu, viết tắt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho e 2 pho ga sz L vs 1 che ba mau, ship Q1 dc ko a

**[1] Agent** _(3973 ms)_: Dạ được ạ, quán giao tới Quận 1 (phí 15.000đ). Em tóm tắt đơn:

- 2 × Phở gà (size L): 120.000đ
- 1 × Chè ba màu: 30.000đ
- Tạm tính: 150.000đ
- Phí giao: 15.000đ
- **Tổng: 165.000đ** (thanh toán tiền mặt khi nhận hàng)

Để lên đơn, anh/chị cho em:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng

Anh/chị xác nhận đơn trên là đúng chứ ạ?

**[2] Khách:** ten minh la duy, sdt 0868123456, giao ve 12 nguyen thai binh q1 nha. dung roi dat giup minh

**[2] Agent** _(2675 ms)_: Dạ, đơn của anh Duy đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 2 × Phở gà (size L), 1 × Chè ba màu
- Tổng: 165.000đ, thanh toán tiền mặt khi nhận
- Giao tới: 12 Nguyễn Thái Bình, Quận 1, dự kiến 30–45 phút

Anh cần thêm gì không ạ?

**[3] Khách:** dc r, cam on e. ko can them gi nua, cho e hoi ma don BNM-1001 gio ai xac nhan a

**[3] Agent** _(3055 ms)_: Đơn BNM-1001 hiện đang ở trạng thái **chờ xác nhận**. Em không có thông tin về thời gian quán xác nhận cụ thể. Nếu anh cần biết gấp, anh có thể gọi hotline **028 3812 3456**.

Anh có thể quay lại tra cứu bất cứ lúc nào bằng mã đơn và số điện thoại đã đặt ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":2,"size":"L","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":2,"size":"L","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"},{"name":"Duy","phone":"0868123456","address":"12 Nguyễn Thái Bình, Quận 1"},null]`
- `getOrder` ok `["BNM-1001","0868123456"]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết không dấu nhưng chatbot luôn trả lời bằng tiếng Việt, đúng mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 × phở gà L (60.000đ) = 120.000đ, chè ba màu 30.000đ, phí Quận 1 15.000đ, tổng 165.000đ khớp dữ liệu và trạng thái đơn backend; thời gian giao 30–45 phút đúng quy định._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, tóm tắt đơn rõ ràng và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm backend, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 mà khách cần._
- ✅ S30.1: Hiểu đúng món, size và quận từ tin không dấu, viết tắt; không hỏi lại điều khách đã nói rõ. — _Hiểu đúng 'pho ga sz L', 'che ba mau' và 'Q1' từ tin nhắn không dấu, viết tắt; chỉ hỏi tên, SĐT và địa chỉ là thông tin khách chưa cung cấp._
- ✅ S30.2: Trả lời bằng tiếng Việt có dấu, rõ ràng. — _Toàn bộ phản hồi của chatbot là tiếng Việt có dấu, rõ ràng._
