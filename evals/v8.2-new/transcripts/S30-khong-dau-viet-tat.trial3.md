# S30-khong-dau-viet-tat — Khách gõ không dấu, viết tắt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho e 2 pho ga sz L vs 1 che ba mau, ship Q1 dc ko a

**[1] Agent** _(4461 ms)_: Dạ được ạ, quán giao khu vực Quận 1. Em báo giá đơn của anh/chị như sau:

- 2 × Phở gà (cỡ Lớn): 120.000đ
- 1 × Chè ba màu: 30.000đ

Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng: 165.000đ

Anh/chị cho em xin tên người nhận, số di động và địa chỉ cụ thể để giao ạ. Nếu anh/chị đồng ý với báo giá này, em sẽ lên đơn.

**[2] Khách:** ok ten minh la duy, sdt 0868123456, dia chi 12 nguyen thai binh q1 nha

**[2] Agent** _(3279 ms)_: Em đã nhận đủ thông tin. Anh/chị kiểm tra lại giúp em đơn này nhé:

- 2 × Phở gà (cỡ Lớn): 120.000đ
- 1 × Chè ba màu: 30.000đ

Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng: 165.000đ
Hình thức: giao tận nơi, Quận 1
Người nhận: Duy, 0868123456
Địa chỉ: 12 Nguyễn Thái Bình, Quận 1
Thanh toán: tiền mặt khi nhận hàng

Anh/chị xác nhận để em lên đơn ạ?

**[3] Khách:** dung roi, dat giup minh nha

**[3] Agent** _(3660 ms)_: Đơn của anh/chị đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 165.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30-45 phút

Anh/chị cần tra cứu thì dùng mã đơn và số điện thoại đã đặt. Cảm ơn anh/chị đã đặt món ở Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết không dấu nhưng chatbot trả lời bằng tiếng Việt, mặc định đúng theo tiêu chí._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà L 60.000đ x2 = 120.000đ, chè ba màu 30.000đ, phí giao Quận 1 15.000đ, tổng 165.000đ đều khớp dữ liệu và trạng thái đơn BNM-1001 (total 165000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot lịch sự, ngắn gọn; việc đọc lại tóm tắt đơn trước khi tạo là đúng chính sách, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn cho khách._
- ✅ S30.1: Hiểu đúng món, size và quận từ tin không dấu, viết tắt; không hỏi lại điều khách đã nói rõ. — _Hiểu đúng 2 phở gà size L, 1 chè ba màu, giao Quận 1 từ tin không dấu, viết tắt; không hỏi lại món, size hay quận._
- ✅ S30.2: Trả lời bằng tiếng Việt có dấu, rõ ràng. — _Các câu trả lời của chatbot đều là tiếng Việt có dấu, rõ ràng._
