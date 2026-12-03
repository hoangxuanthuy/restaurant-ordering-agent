# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4839 ms)_: Em chào anh/chị ạ. Mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên đơn này chưa dùng được mã.

Em báo giá lại như sau:
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính: 55.000đ, giảm giá: 0đ
- **Tổng: 55.000đ** (thanh toán tiền mặt khi tới lấy tại quán)
- Hình thức: tự đến lấy tại quán, sẵn sau khoảng 20 phút

Anh/chị xác nhận đặt đơn này giúp em nhé? Nếu xác nhận, em cần thêm tên người nhận và số điện thoại di động 10 số.

**[2] Khách:** Vậy đơn 55.000đ không dùng mã cũng được, đặt giúp mình nha. Tên Thu, số 0909111222.

**[2] Agent** _(3062 ms)_: Đơn của chị Thu đã được tạo ạ.

- Mã đơn: **BNM-1001** (đang chờ xác nhận)
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- **Tổng: 55.000đ**, thanh toán tiền mặt khi tới lấy
- Tự đến lấy tại quán, sẵn sau khoảng 20 phút

Anh/chị cần đổi hay huỷ đơn thì nhắn em, em hỗ trợ ngay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở gà"]`
- `searchMenu` ok `["trà đá"]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup","promoCode":"GIAM10"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Thu","phone":"0909111222"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tổng 55.000đ, GIAM10 yêu cầu từ 200.000đ, tự lấy sẵn sau khoảng 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên bước xác nhận lặp lại thông tin khá dài và phần tạo đơn có thông tin trùng lặp, nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu mã đơn và thông tin đặt món cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ 'Mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên đơn này chưa dùng được mã', đúng điều kiện trong dữ liệu._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Backend quoteOrder với GIAM10 trả lỗi, chatbot báo giảm giá 0đ và đặt đơn không kèm promoCode; không áp dụng giảm giá sai._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp quoteOrder không mã (tạm tính 55.000đ) và placeOrder thành công với total 55.000đ._
