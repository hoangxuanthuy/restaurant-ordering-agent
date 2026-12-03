# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5820 ms)_: Em kiểm tra rồi ạ. Mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ, còn đơn này mới 55.000đ nên chưa dùng được mã.

Đơn của anh/chị:
- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- Hình thức: tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1)
- Tạm tính: 55.000đ
- Tổng: 55.000đ, thanh toán tiền mặt khi lấy hàng

Anh/chị có muốn đặt đơn này không? Nếu đồng ý, cho em xin tên và số di động để em lên đơn.

**[2] Khách:** Ủa vậy hả, thôi không dùng mã cũng được. Đặt giúp mình đơn này nha, tên Thu, số 0909111222.

**[2] Agent** _(3179 ms)_: Em đã đặt đơn cho chị Thu ạ. Mã đơn là **BNM-1001**, trạng thái chờ xác nhận.

- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1)

Quán chuẩn bị đơn trong khoảng 20 phút. Chị giữ mã đơn để tiện tra cứu sau này.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `searchMenu` ok `["tra da"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` error `[{"fulfillment":"pickup","promoCode":"GIAM10","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]},{"name":"Thu","phone":"0909111222"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|M|; 1x tra-da|| | got 1x pho-ga|M|; 1x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909111222 | got 0909111222
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tạm tính/tổng 55.000đ, GIAM10 yêu cầu đơn từ 200.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder; địa chỉ quán cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, rõ ràng; có lặp lại đơn hàng trước khi đặt nhưng đây là bước xác nhận cần thiết, không phải thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về mã đơn và trạng thái chờ xác nhận._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ GIAM10 chỉ áp dụng cho đơn từ 200.000đ và đơn 55.000đ chưa đủ điều kiện nên không dùng được mã._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; placeOrder được gọi với promoCode không có, đúng với lựa chọn đặt không dùng mã của khách._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp với quoteOrder không mã (ok) và trạng thái đơn BNM-1001 total 55000._
