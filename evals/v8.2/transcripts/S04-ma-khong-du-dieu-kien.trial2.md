# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5592 ms)_: Dạ, mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ nên đơn này chưa đủ điều kiện ạ. Em báo giá lại không kèm mã như sau:

- 1 × Phở gà (cỡ Vừa): 50.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 55.000đ

Hình thức nhận: tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn sẵn sau khoảng 20 phút, thanh toán tiền mặt khi tới lấy.

Anh/chị xác nhận đặt đơn này giúp em nhé? Nếu đồng ý, anh/chị cho em xin tên người nhận và số điện thoại di động 10 số.

**[2] Khách:** Ủa vậy hả, thôi đặt giúp mình đơn này không dùng mã nữa nha. Tên Thu, số 0909111222.

**[2] Agent** _(3696 ms)_: Dạ, đơn của anh/chị đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 55.000đ, thanh toán tiền mặt khi nhận
- Thời gian: sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30

Cảm ơn anh/chị Thu đã đặt món ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà cỡ Vừa 50.000đ, Trà đá 5.000đ, tạm tính 55.000đ, giờ sẵn khoảng 20 phút và địa chỉ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder (đơn BNM-1001 tổng 55.000đ)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại) và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool như quoteOrder/placeOrder, JSON thô, mã lỗi hay itemId; chỉ nói 'đơn đã được tạo' và mã đơn cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ 'mã GIAM10 chỉ áp dụng cho đơn có tạm tính từ 200.000đ nên đơn này chưa đủ điều kiện', đúng với chính sách._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn được đặt với Giảm giá 0đ, không áp dụng GIAM10; backend quoteOrder có promoCode bị lỗi và placeOrder được gọi không kèm mã, đúng ý khách sau khi được giải thích._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Tổng tiền báo khách là 55.000đ, khớp với kết quả quoteOrder không mã (ok) và tổng đơn trong trạng thái cuối cùng là 55000._
