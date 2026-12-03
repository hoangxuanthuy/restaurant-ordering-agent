# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(6244 ms)_: Dạ, mã GIAM10 áp dụng cho đơn từ 200.000đ, nên đơn phở gà và trà đá của anh/chị hiện chưa đủ điều kiện để áp mã ạ. Anh/chị có thể thêm món để đơn đạt mức này, hoặc em báo giá đơn không kèm mã. Anh/chị muốn chọn cách nào ạ?

**[2] Khách:** Dạ vậy à, thôi mình không thêm món nữa, cứ đặt 1 phở gà size vừa với 1 trà đá không dùng mã cũng được nha. Mình qua lấy luôn.

**[2] Agent** _(3902 ms)_: Dạ em xin đọc lại đơn ạ:
- 1 Phở gà, size M (Vừa): 50.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Sau đó anh/chị xác nhận giúp em "đúng rồi" hoặc "ok đặt đi" để em đặt đơn ạ.

**[3] Khách:** Dạ mình tên Thu, số điện thoại 0909111222 nha. Đúng rồi, đặt giúp mình nhé!

**[3] Agent** _(4208 ms)_: Dạ em đã đặt đơn cho anh/chị Thu ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 1 Phở gà, size M (Vừa): 50.000đ
- 1 Trà đá: 5.000đ
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1.
Đơn sẵn sau khoảng 20 phút. Anh/chị giữ mã đơn BNM-1001 để tiện tra cứu nhé. Cảm ơn anh/chị đã đặt đơn ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size M 50.000đ, trà đá 5.000đ, tạm tính 55.000đ, GIAM10 yêu cầu đơn từ 200.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder (total 55000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên bước xác nhận đọc lại đơn khá dài và lượt 3 lặp lại chi tiết món, nhưng không hỏi lại điều khách đã nói nên vẫn đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 là thông tin cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nêu rõ 'mã GIAM10 áp dụng cho đơn từ 200.000đ, nên đơn ... hiện chưa đủ điều kiện để áp mã', giải thích đúng điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp mã; báo 'Giảm giá: 0đ' và đặt đơn không có promoCode, đúng với placeOrder không có mã._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ ở cả bước xác nhận và sau khi đặt, khớp với backend total 55000._
