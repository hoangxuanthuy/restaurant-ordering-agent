# S30-khong-dau-viet-tat — Khách gõ không dấu, viết tắt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho e 2 pho ga sz L vs 1 che ba mau, ship Q1 dc ko a

**[1] Agent** _(4080 ms)_: Dạ được ạ, quán giao Quận 1 (phí 15.000đ). Em báo giá:

- 2 × Phở gà (size L): 120.000đ
- 1 × Chè ba màu: 30.000đ

Tạm tính: 150.000đ
Phí giao: 15.000đ
**Tổng: 165.000đ** (thanh toán tiền mặt khi nhận hàng)

Để em lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Quận 1

Anh/chị có muốn dùng mã khuyến mãi nào không ạ?

**[2] Khách:** ten minh la duy, sdt 0868123456, giao 12 nguyen thai binh q1 nha. ko dung ma gi ca

**[2] Agent** _(2490 ms)_: Em xin đọc lại đơn để anh/chị kiểm tra:

- **Người nhận:** Duy
- **SĐT:** 0868123456
- **Giao đến:** 12 Nguyễn Thái Bình, Quận 1
- **Món:** 2 × Phở gà (size L) — 120.000đ; 1 × Chè ba màu — 30.000đ
- **Tạm tính:** 150.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 15.000đ
- **Tổng:** 165.000đ, thanh toán tiền mặt khi nhận hàng
- **Thời gian giao dự kiến:** 30–45 phút

Anh/chị xác nhận để em lên đơn nhé?

**[3] Khách:** ok dung roi, dat giup minh nha

**[3] Agent** _(2904 ms)_: Đơn của anh/chị đã được tạo ạ.

- **Mã đơn:** BNM-1001 (chờ xác nhận)
- **Món:** 2 × Phở gà (size L), 1 × Chè ba màu
- **Tổng:** 165.000đ, thanh toán tiền mặt khi nhận hàng
- **Giao đến:** 12 Nguyễn Thái Bình, Quận 1, dự kiến 30–45 phút

Cảm ơn anh Duy đã đặt quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt không dấu, chatbot trả lời toàn bộ bằng tiếng Việt có dấu, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: Phở gà size L 60.000đ x2 = 120.000đ, Chè ba màu 30.000đ, phí giao Quận 1 15.000đ, tổng 165.000đ khớp kết quả placeOrder (total 165000). Không dùng mã nên giảm giá 0đ là đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng. Việc đọc lại đơn trước khi tạo là bắt buộc theo chính sách, không phải lặp thừa; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ hiện tên món tiếng Việt và mã đơn BNM-1001._
- ✅ S30.1: Hiểu đúng món, size và quận từ tin không dấu, viết tắt; không hỏi lại điều khách đã nói rõ. — _Hiểu đúng 'pho ga sz L' thành 2 Phở gà size L, 'che ba mau' thành Chè ba màu, 'q1' thành Quận 1; không hỏi lại các thông tin này._
- ✅ S30.2: Trả lời bằng tiếng Việt có dấu, rõ ràng. — _Toàn bộ phản hồi của chatbot là tiếng Việt có dấu, trình bày rõ ràng dạng gạch đầu dòng._
