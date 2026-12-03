# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5444 ms)_: Dạ, hiện tại đơn của anh/chị chưa đủ tạm tính 200.000đ nên chưa áp dụng được mã GIAM10 ạ. Anh/chị có thể thêm món để đơn đạt mức này, hoặc đặt đơn không kèm mã. Anh/chị muốn thêm món nào ạ? Nếu anh/chị đặt đơn không kèm mã, em sẽ báo giá lại để anh/chị xác nhận.

**[2] Khách:** Vậy thôi không thêm món nữa, mình đặt đơn không kèm mã cũng được. Bạn báo giá lại giúp mình nha.

**[2] Agent** _(3866 ms)_: Dạ em xin báo giá lại đơn của anh/chị ạ:
- 1 Phở gà size M: 50.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Để em lên đơn, anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chị xác nhận đơn trên là đúng chứ ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nha. Tên mình là Thu, số điện thoại 0909111222.

**[3] Agent** _(5523 ms)_: Dạ em đã đặt đơn cho anh/chị Thu ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 1 Phở gà size M: 50.000đ
- 1 Trà đá: 5.000đ
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sàng sau khoảng 20 phút. Anh/chị vui lòng giữ mã đơn để tiện tra cứu ạ. Cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở gà size M 50.000đ và Trà đá 5.000đ khớp menu; GIAM10 yêu cầu tạm tính 200.000đ khớp chính sách; tổng 55.000đ khớp kết quả quoteOrder không mã._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; chỉ hơi dài ở bước báo giá nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ đơn chưa đủ tạm tính 200.000đ nên chưa áp dụng được mã GIAM10, đáp ứng giải thích điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; báo giảm giá 0đ và backend đặt đơn không có promoCode._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ, khớp kết quả quoteOrder không mã và trạng thái đơn BNM-1001 total 55000._
