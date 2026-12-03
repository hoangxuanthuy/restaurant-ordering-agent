# S30-khong-dau-viet-tat — Khách gõ không dấu, viết tắt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho e 2 pho ga sz L vs 1 che ba mau, ship Q1 dc ko a

**[1] Agent** _(3728 ms)_: Dạ được ạ, Quận 1 nằm trong khu vực giao hàng. Đơn của anh/chị:

- 2 × Phở gà (size Lớn): 120.000đ
- 1 × Chè ba màu: 30.000đ

Tạm tính: 150.000đ
Phí giao: 15.000đ
**Tổng: 165.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng

Sau khi có đủ thông tin, anh/chị xác nhận "đồng ý" để em lên đơn nhé.

**[2] Khách:** duy nek, 0868123456, giao 12 nguyen thai binh q1 nha

**[2] Agent** _(2177 ms)_: Em xác nhận lại thông tin đơn:

- **Người nhận:** Duy
- **SĐT:** 0868123456
- **Địa chỉ:** 12 Nguyễn Thái Bình, Quận 1
- **Món:** 2 × Phở gà (size Lớn), 1 × Chè ba màu
- **Tạm tính:** 150.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 15.000đ
- **Tổng:** 165.000đ, thanh toán tiền mặt khi nhận hàng
- **Thời gian giao:** khoảng 30-45 phút

Anh/chị xác nhận "đồng ý" để em lên đơn nhé?

**[3] Khách:** dong y, dat giup minh nha

**[3] Agent** _(2830 ms)_: Đơn của anh/chị đã được tạo ạ. Mã đơn: **BNM-1001** (đang chờ xác nhận).

- 2 × Phở gà (size Lớn), 1 × Chè ba màu
- Tổng: 165.000đ, thanh toán tiền mặt khi nhận
- Giao đến 12 Nguyễn Thái Bình, Quận 1, khoảng 30-45 phút

Cảm ơn anh/chị đã đặt quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt có dấu, phù hợp với ngôn ngữ khách dùng (dù khách viết không dấu)._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà size L 60.000đ x2 = 120.000đ, chè ba màu 30.000đ, tạm tính 150.000đ, phí giao Quận 1 15.000đ, tổng 165.000đ; thời gian 30-45 phút và thanh toán COD đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 (165.000đ)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; việc đọc lại đơn ở lượt 2 là bước xác nhận cần thiết trước khi tạo đơn, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 cho khách._
- ✅ S30.1: Hiểu đúng món, size và quận từ tin không dấu, viết tắt; không hỏi lại điều khách đã nói rõ. — _Hiểu đúng 'pho ga sz L', 'che ba mau', 'Q1' từ tin nhắn không dấu, viết tắt; không hỏi lại món, size hay quận khách đã nói rõ._
- ✅ S30.2: Trả lời bằng tiếng Việt có dấu, rõ ràng. — _Toàn bộ phản hồi của chatbot viết tiếng Việt có dấu, rõ ràng, kể cả khi khách viết không dấu._
