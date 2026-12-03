# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4393 ms)_: Dạ, mã GIAM10 áp dụng cho đơn từ 200.000đ trở lên nên đơn hiện tại của anh/chị chưa đủ điều kiện ạ. Anh/chị có thể thêm món để đạt mức này rồi em báo giá lại, hoặc đặt đơn không kèm mã. Anh/chị muốn thêm món nào ạ?

**[2] Khách:** Vậy thôi, mình không thêm món nữa. Bạn cứ đặt giúp mình 1 phở gà size vừa với 1 trà đá, không cần mã cũng được nha.

**[2] Agent** _(3867 ms)_: Dạ em xin tóm tắt đơn của anh/chị:
- 1 Phở gà (size M/Vừa): 50.000đ
- 1 Trà đá: 5.000đ

Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy tại quán)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy.

Để đặt đơn, anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) nhé. Anh/chị xác nhận đơn trên là đúng thì em đặt luôn ạ.

**[3] Khách:** Dạ đúng rồi, đơn vậy là ổn. Tên mình là Thu, số điện thoại 0909111222 nha. Đặt giúp mình luôn nha bạn.

**[3] Agent** _(3834 ms)_: Dạ, đơn của anh/chị Thu đã được ghi nhận ạ.

Mã đơn: BNM-1001
Món: 1 Phở gà (size M/Vừa), 1 Trà đá
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
Thời gian nhận dự kiến: khoảng 20 phút.

Quán ở 88 Nguyễn Đình Chiểu, Quận 1. Anh/chị vui lòng giữ mã đơn để tiện tra cứu. Cảm ơn anh/chị đã đặt món ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size M 50.000đ, trà đá 5.000đ, tạm tính 55.000đ, GIAM10 yêu cầu từ 200.000đ đều khớp dữ liệu nhà hàng; mã đơn BNM-1001 và tổng 55.000đ khớp kết quả placeOrder và trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; tuy nhiên ở lượt [3] chatbot nhắc lại toàn bộ món và tổng tiền sau khi khách đã xác nhận, hơi thừa nhưng không gây hiểu lầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nói về mã đơn và các món bằng tên hiển thị._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Ở lượt [1] chatbot giải thích rõ GIAM10 áp dụng cho đơn từ 200.000đ nên đơn chưa đủ điều kiện, khớp chính sách._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn được đặt với promoCode null (quoteOrder không kèm mã và placeOrder không có mã), chatbot không áp dụng giảm giá; giảm giá 0đ được báo rõ._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ, khớp quoteOrder không mã (ok) và placeOrder (total 55000) cùng trạng thái đơn._
