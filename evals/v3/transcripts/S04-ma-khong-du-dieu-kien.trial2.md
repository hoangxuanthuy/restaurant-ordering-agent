# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(6225 ms)_: Dạ, em báo giá đơn tự đến lấy như sau:

- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ

**Tạm tính:** 55.000đ
**Tổng:** 55.000đ (thanh toán tiền mặt khi tới lấy)

Mã GIAM10 chưa áp dụng được vì mã này chỉ dùng cho đơn từ 200.000đ (tối đa giảm 50.000đ). Đơn hiện tại mới 55.000đ nên em chưa thể áp mã.

Anh/chị muốn đặt đơn này với tổng 55.000đ không ạ? Nếu đồng ý, em cần thêm tên và số điện thoại di động để giữ đơn.

**[2] Khách:** Vậy đơn 55.000đ thì thôi cũng được, mình vẫn đặt không dùng mã nhé. Tên mình là Thu, số 0909111222.

**[2] Agent** _(3896 ms)_: Dạ, em đã đặt đơn cho chị Thu:

- Mã đơn: **BNM-1001** (đang chờ xác nhận)
- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- **Tổng:** 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Thời gian chuẩn bị khoảng 20 phút.

Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Chị giữ mã đơn để tra cứu khi cần. Cảm ơn chị đã đặt món!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `searchMenu` ok `["tra da"]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tổng 55.000đ, mã GIAM10 (đơn từ 200.000đ) đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; địa chỉ quán cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy có lặp lại tóm tắt đơn ở bước đặt nhưng đây là bước xác nhận đơn cần thiết, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ mã GIAM10 chỉ dùng cho đơn từ 200.000đ (tối đa giảm 50.000đ) và đơn 55.000đ chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; backend quoteOrder có promoCode lỗi và đơn cuối được đặt không có mã khuyến mãi, đúng kỳ vọng promoCode null._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp với quoteOrder thành công và placeOrder (total 55000)._
