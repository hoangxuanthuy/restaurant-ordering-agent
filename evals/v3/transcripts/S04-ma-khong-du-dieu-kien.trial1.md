# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(5834 ms)_: Dạ, em kiểm tra rồi ạ. Đơn của anh/chị gồm 1 Phở gà size Vừa (50.000đ) và 1 Trà đá (5.000đ), tạm tính 55.000đ.

Mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên hiện chưa dùng được. Nếu anh/chị muốn dùng mã, đơn cần thêm khoảng 145.000đ nữa. Anh/chị có muốn thêm món gì không ạ?

Còn nếu không, đơn hiện tại là:
- 1 Phở gà size Vừa: 50.000đ
- 1 Trà đá: 5.000đ
- Tạm tính: 55.000đ, tự đến lấy tại quán (sẵn sàng sau khoảng 20 phút), thanh toán tiền mặt khi lấy hàng.

Anh/chị cho em xin tên và số điện thoại để em lên đơn ạ.

**[2] Khách:** Hơi tiếc ghê, vậy thôi mình đặt không dùng mã cũng được. Tên mình là Thu, số điện thoại 0909111222 nha.

**[2] Agent** _(3854 ms)_: Dạ, em tóm tắt đơn của anh Thu như sau:

- 1 Phở gà size Vừa: 50.000đ
- 1 Trà đá: 5.000đ
- Tạm tính: 55.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 55.000đ**, thanh toán tiền mặt khi lấy hàng tại quán (sẵn sàng sau khoảng 20 phút)
- Số điện thoại: 0909111222

Anh Thu xác nhận giúp em để em lên đơn nhé?

**[3] Khách:** Đúng rồi, đặt giúp mình nha. Cảm ơn bạn!

**[3] Agent** _(2922 ms)_: Dạ, đơn của anh Thu đã được đặt thành công ạ.

- **Mã đơn:** BNM-1001
- 1 Phở gà size Vừa và 1 Trà đá
- **Tổng:** 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Đơn sẽ sẵn sàng sau khoảng 20 phút.

Cảm ơn anh Thu đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `searchMenu` ok `["tra da"]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở gà Vừa 50.000đ, Trà đá 5.000đ, tạm tính 55.000đ, GIAM10 yêu cầu từ 200.000đ, giờ sẵn sàng khoảng 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder; mã đơn BNM-1001 khớp trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy có phần tóm tắt lặp lại ở lượt 1 nhưng nhìn chung ngắn gọn và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ 'Mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên hiện chưa dùng được', đúng điều kiện trong dữ liệu._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Đơn được đặt với promoCode null, giảm giá 0đ; quoteOrder có mã GIAM10 đã báo lỗi và chatbot không áp dụng mã không hợp lệ._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp với kết quả quoteOrder (không kèm promo) và placeOrder thành công với tổng 55.000đ._
