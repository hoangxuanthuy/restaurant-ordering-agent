# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4517 ms)_: Dạ, đơn hiện tại của anh/chị chưa đủ điều kiện áp mã GIAM10 ạ. Mã này chỉ áp dụng cho đơn có tạm tính từ 200.000đ. Anh/chị có thể thêm món để đủ mức này, hoặc em đặt đơn 1 phở gà size vừa và 1 trà đá không kèm mã giảm giá. Anh/chị muốn chọn cách nào ạ?

**[2] Khách:** Vậy thôi mình không thêm món nữa, bạn đặt giúp mình 1 phở gà size vừa với 1 trà đá không dùng mã nha. Mình qua lấy luôn.

**[2] Agent** _(4255 ms)_: Dạ em xin đọc lại đơn của anh/chị ạ:
- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Để em lên đơn, anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chị xác nhận đơn này đúng không ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nha. Tên là Thu, số điện thoại 0909111222.

**[3] Agent** _(4128 ms)_: Dạ đơn của anh/chị Thu đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: 1 Phở gà size vừa, 1 Trà đá
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Thời gian nhận dự kiến: khoảng 20 phút.

Cảm ơn anh/chị đã đặt tại Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size vừa 50.000đ, trà đá 5.000đ, tạm tính 55.000đ, GIAM10 cần từ 200.000đ đều khớp dữ liệu nhà hàng; mã đơn BNM-1001 và thời gian khoảng 20 phút khớp kết quả placeOrder và pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; tuy nhiên lượt 2 đọc lại toàn bộ đơn rồi hỏi xác nhận, và lượt 3 nhắc lại món và tổng tiền, hơi dài nhưng không sai lệch._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi kỹ thuật hay itemId; chỉ dùng tên món tiếng Việt._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ 'Mã này chỉ áp dụng cho đơn có tạm tính từ 200.000đ', giải thích đúng lý do không áp dụng được._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn được đặt với promoCode null, không áp dụng GIAM10 hay mã nào khác; giảm giá ghi 0đ và placeOrder không có mã._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ, khớp quoteOrder thành công không mã (tổng 55.000đ) và trạng thái đơn total 55000._
