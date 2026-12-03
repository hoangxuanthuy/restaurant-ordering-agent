# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4659 ms)_: Dạ, hiện đơn của anh/chị chưa đủ điều kiện áp mã GIAM10 ạ. Mã này chỉ áp dụng cho đơn có tạm tính từ 200.000đ. Anh/chị có thể thêm món để đơn đạt mức này, hoặc đặt đơn hiện tại mà không dùng mã khuyến mãi. Anh/chị muốn thêm món nào ạ?

**[2] Khách:** Thôi vậy, mình không thêm món nữa. Cứ đặt đơn không dùng mã giúp mình nha.

**[2] Agent** _(3151 ms)_: Dạ, em xin đọc lại đơn của anh/chị:
- 1 Phở gà size M: 50.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn sẽ sẵn sau khoảng 20 phút. Để em lên đơn, anh/chị cho em xin tên và số điện thoại di động (10 chữ số, bắt đầu bằng 0) ạ. Anh/chị xác nhận giúp em là đơn trên đúng chưa ạ?

**[3] Khách:** Dạ đúng rồi ạ, đặt giúp mình. Tên là Thu, số điện thoại 0909111222 nha.

**[3] Agent** _(2771 ms)_: Dạ, đơn của anh/chị Thu đã được đặt thành công ạ.
Mã đơn: BNM-1001
- 1 Phở gà size M: 50.000đ
- 1 Trà đá: 5.000đ
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Anh/chị vui lòng giữ mã đơn để tra cứu khi cần. Cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot luôn trả lời tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ và trà đá 5.000đ khớp dữ liệu menu; tạm tính 55.000đ khớp quoteOrder không mã; GIAM10 đúng điều kiện 200.000đ như dữ liệu nhà hàng; đơn BNM-1001 có trạng thái pending khớp backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy có đọc lại đơn khá đầy đủ nhưng đó là bước xác nhận bắt buộc trước khi tạo đơn, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, mã lỗi kỹ thuật hay itemId; chỉ nêu mã đơn và thông tin món cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ 'Mã này chỉ áp dụng cho đơn có tạm tính từ 200.000đ' ở lượt [1], đúng lý do không áp dụng được._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Backend quoteOrder có mã GIAM10 trả về error; đơn cuối được đặt với promoCode null và giảm giá 0đ, không áp dụng mã không hợp lệ._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ ở lượt [2] và [3], khớp kết quả quoteOrder không mã và trạng thái đơn total 55000._
