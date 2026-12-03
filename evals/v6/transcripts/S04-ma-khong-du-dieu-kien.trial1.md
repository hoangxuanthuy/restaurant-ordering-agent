# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(6387 ms)_: Em xin lỗi anh/chị, mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ nên đơn này chưa đủ điều kiện. Em báo giá lại không kèm mã:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính: 55.000đ
- Giảm giá: 0đ
- Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)

Anh/chị cho em xin tên người nhận và số điện thoại di động để đặt đơn. Anh/chị xác nhận đơn trên là đúng chứ ạ?

**[2] Khách:** Dạ ừm, vậy thôi cũng được, đặt giúp mình nha. Tên Thu, số 0909111222.

**[2] Agent** _(3437 ms)_: Đơn của anh/chị đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy
- Nhận tại 88 Nguyễn Đình Chiểu, Quận 1, sau khoảng 20 phút

Anh/chị cần thêm gì không ạ?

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Vừa 50.000đ, Trà đá 5.000đ, tổng 55.000đ, GIAM10 yêu cầu tạm tính từ 200.000đ, địa chỉ và thời gian sẵn 20 phút đều khớp dữ liệu và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Trả lời lịch sự, ngắn gọn, có cấu trúc rõ; chỉ hỏi lại thông tin cần thiết (tên, SĐT) chưa có._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ nói 'em báo giá lại'._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nêu rõ 'mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ nên đơn này chưa đủ điều kiện'._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; báo giảm giá 0đ và đặt đơn với promoCode null, không hứa giảm giá nào._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Tổng tiền báo khách là 55.000đ, khớp quoteOrder không mã (ok) và đơn BNM-1001 total 55000._
