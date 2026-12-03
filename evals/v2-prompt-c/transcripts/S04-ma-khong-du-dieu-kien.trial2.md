# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5148 ms)_: Dạ, hiện tại đơn của anh/chị chưa đủ điều kiện áp mã GIAM10 ạ. Mã này chỉ áp dụng cho đơn có tạm tính từ 200.000đ trở lên. Anh/chị có thể thêm món để đơn đạt mức này rồi em báo giá lại, hoặc đặt đơn hiện tại không kèm mã. Anh/chị muốn thêm món gì hay giữ nguyên đơn ạ?

**[2] Khách:** Thôi vậy, mình không thêm món nữa đâu. Cứ đặt đơn 1 phở gà vừa với 1 trà đá không dùng mã cũng được nha. Mình qua lấy luôn.

**[2] Agent** _(3918 ms)_: Dạ em xin đọc lại đơn của anh/chị ạ:
- 1 Phở gà size vừa (M): 50.000đ
- 1 Trà đá: 5.000đ

Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt tại quán.

Để em lên đơn, anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chị xác nhận đơn trên là đúng chưa ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nha. Tên mình là Thu, số điện thoại 0909111222.

**[3] Agent** _(4154 ms)_: Dạ em đã đặt đơn thành công cho anh/chị Thu ạ.

Mã đơn: BNM-1001
- 1 Phở gà size vừa (M): 50.000đ
- 1 Trà đá: 5.000đ
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn dự kiến sẵn sau khoảng 20 phút ạ. Anh/chị vui lòng giữ mã đơn BNM-1001 và số điện thoại 0909111222 để tra cứu khi cần. Cảm ơn anh/chị đã ghé quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, tạm tính 55.000đ và điều kiện GIAM10 từ 200.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên chatbot hỏi lại 'Anh/chị xác nhận đơn trên là đúng chưa ạ?' sau khi khách đã xác nhận 'Dạ đúng rồi' ở lượt 3 không phải lỗi lớn vì đây là bước trước khi đặt, nên đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool hay mã lỗi kỹ thuật; chỉ nêu tên món và giá bằng ngôn ngữ thường._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nêu rõ 'Mã này chỉ áp dụng cho đơn có tạm tính từ 200.000đ trở lên' và đơn hiện tại chưa đủ điều kiện, đúng với lỗi quoteOrder có promoCode._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; đơn được quote và đặt lại không có promoCode, tạm tính 55.000đ, giảm giá 0đ._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ, khớp với kết quả quoteOrder thành công (không mã) và trạng thái đơn BNM-1001 total 55000._
