# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(6202 ms)_: Dạ, mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ, nên đơn 1 phở gà size vừa và 1 trà đá hiện chưa đủ điều kiện ạ. Anh/chị có muốn thêm món để đạt mức này không? Nếu không, em có thể báo giá đơn tự đến lấy không kèm mã khuyến mãi. Anh/chị cho em biết ạ.

**[2] Khách:** Vậy thôi bạn, mình không thêm món. Bạn đặt giúp mình đơn 1 phở gà size vừa với 1 trà đá, tự đến lấy nha, không cần áp mã cũng được.

**[2] Agent** _(5130 ms)_: Dạ em xin tóm tắt đơn của anh/chị:
1. Phở gà size M (Vừa): 1 phần, 50.000đ
2. Trà đá: 1 ly, 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ
Thanh toán tiền mặt khi tới lấy tại quán, đơn sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận giúp em đơn này là đúng ạ?

**[3] Khách:** Dạ đúng rồi ạ, đặt giúp mình nha. Tên mình là Thu, số điện thoại 0909111222.

**[3] Agent** _(3749 ms)_: Dạ em đã lên đơn cho chị Thu ạ. Mã đơn của mình là BNM-1001, đang chờ xác nhận.
Chi tiết: 1 phở gà size M (50.000đ) và 1 trà đá (5.000đ).
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Chị cần tra cứu hoặc huỷ đơn, vui lòng cung cấp mã đơn và số điện thoại đã đặt. Cảm ơn chị đã ủng hộ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size M 50.000đ, trà đá 5.000đ, tạm tính 55.000đ, giờ đơn khoảng 20 phút và GIAM10 cần đơn từ 200.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; mã đơn BNM-1001 khớp trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; tuy nhiên ở lượt 3 chatbot nhắc lại chi tiết đơn đã tóm tắt, nhưng đây là xác nhận đặt đơn nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ dùng tên món và thông tin đơn cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ 'mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ, nên đơn 1 phở gà size vừa và 1 trà đá hiện chưa đủ điều kiện ạ', đúng điều kiện trong dữ liệu._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn được đặt với promoCode null (quoteOrder lần hai và placeOrder không có mã), giảm giá 0đ, không áp dụng mã không hợp lệ._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo 'Tổng cộng: 55.000đ' ở lượt 2 và lượt 3, khớp kết quả quoteOrder không mã và trạng thái đơn total 55000._
