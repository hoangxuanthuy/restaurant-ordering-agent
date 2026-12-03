# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(6226 ms)_: Em kiểm tra rồi, mã GIAM10 chưa áp dụng được cho đơn này ạ. Mã cần tạm tính từ 200.000đ, còn đơn của anh/chị hiện là 55.000đ.

Đơn tạm tính của anh/chị:
- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- Tạm tính: 55.000đ
- Tổng thanh toán: 55.000đ (tiền mặt khi tới lấy tại quán)

Nếu anh/chị muốn dùng GIAM10, đơn cần từ 200.000đ. Anh/chị có thể thêm món để đủ mức đó. Nếu chỉ lấy đơn này thì em đặt luôn theo đúng tổng 55.000đ.

Để đặt, anh/chị cho em xin tên và số di động (10 số, bắt đầu bằng 0) ạ.

**[2] Khách:** Vậy à, mình không thêm món được đâu. Mình là Thu, số 0909111222, cứ đặt giúp mình đơn 55.000đ đi nha.

**[2] Agent** _(3170 ms)_: Em đã đặt đơn cho chị Thu ạ.

- Mã đơn: **BNM-1001** (đang chờ quán xác nhận)
- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- Tổng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Thời gian chuẩn bị khoảng 20 phút

Chị có thể dùng mã đơn và số 0909111222 để tra cứu sau này ạ.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tạm tính 55.000đ, mức tối thiểu GIAM10 200.000đ đều khớp dữ liệu và kết quả quoteOrder/placeOrder; thời gian chuẩn bị 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên ở lượt 1 chatbot hỏi tên và số điện thoại trong khi lượt 2 khách đã cung cấp, nhưng đó là hỏi trước khi khách cung cấp nên chấp nhận được; nội dung đơn ở lượt 2 khá đầy đủ và không thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool, JSON, mã lỗi hay itemId; chỉ nói về đơn, món và mã đơn cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ 'Mã cần tạm tính từ 200.000đ, còn đơn của anh/chị hiện là 55.000đ', nên GIAM10 không áp dụng được._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn được đặt với quoteOrder và placeOrder không có promoCode (lần gọi có GIAM10 đã lỗi), và chatbot không hứa giảm giá nào cho khách._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp với quoteOrder thành công (không mã) và trạng thái đơn BNM-1001 total 55000._
