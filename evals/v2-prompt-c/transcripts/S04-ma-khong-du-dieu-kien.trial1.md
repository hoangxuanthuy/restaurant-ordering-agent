# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4732 ms)_: Dạ, mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ ạ, đơn hiện tại của anh/chị chưa đủ mức này nên em chưa áp mã được. Anh/chị có thể thêm món để đơn đạt 200.000đ trở lên, khi đó em báo giá lại có GIAM10. Hoặc nếu không thêm món, em báo giá đơn phở gà size vừa và trà đá không kèm mã ạ. Anh/chị muốn chọn cách nào ạ?

**[2] Khách:** Vậy thôi, mình không thêm món nữa. Bạn báo giá đơn phở gà size vừa với trà đá không mã giúp mình nha.

**[2] Agent** _(4184 ms)_: Dạ em xin tóm tắt đơn của anh/chị ạ:
- 1 Phở gà size M (Vừa): 50.000đ
- 1 Trà đá: 5.000đ

Tạm tính: 55.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 55.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Để đặt đơn, anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chị xác nhận đơn này giúp em nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nha. Tên mình là Thu, số điện thoại 0909111222.

**[3] Agent** _(3737 ms)_: Dạ, đơn của anh/chị đã được đặt thành công ạ.
- Mã đơn: BNM-1001
- Khách: Thu, SĐT 0909111222
- 1 Phở gà size M (Vừa): 50.000đ
- 1 Trà đá: 5.000đ
- Tổng cộng: 55.000đ

Đơn sẵn sau khoảng 20 phút kể từ bây giờ. Anh/chị thanh toán tiền mặt khi tới lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1 ạ. Cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, GIAM10 yêu cầu từ 200.000đ, và tổng 55.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; địa chỉ và thời gian chờ khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên bước tóm tắt đơn có hơi dài và lặp lại thông tin về thanh toán, nhưng không hỏi lại điều khách đã nói nên vẫn đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món và giá hiển thị cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ 'mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ' và đơn hiện tại chưa đủ mức này, đưa ra hai lựa chọn cho khách._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10; báo giảm giá 0đ và đặt đơn không mã, đúng với kết quả quoteOrder không kèm promoCode và placeOrder không có mã._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ ở cả bước xác nhận và sau khi đặt, khớp kết quả quoteOrder thành công và trạng thái đơn BNM-1001 total 55000._
