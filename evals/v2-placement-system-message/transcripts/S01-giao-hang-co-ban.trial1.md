# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(6447 ms)_: Dạ em đã báo giá đơn của anh/chị như sau ạ:
- 2 Phở bò tái size L (Lớn): 2 x 65.000đ = 130.000đ
- 1 Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ (chưa áp dụng mã)
Phí giao hàng Quận 3: 15.000đ
Tổng cộng: 170.000đ
Thanh toán tiền mặt khi nhận hàng. Thời gian giao dự kiến 30-45 phút.

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Anh/chị cũng cho em biết có mã khuyến mãi nào không. Sau đó anh/chị xác nhận giúp em để em lên đơn ạ.

**[2] Khách:** Dạ, tên mình là Lan, số điện thoại 0901234567. Giao tới 12 Lê Văn Sỹ, Phường 11, Quận 3 giúp mình nhé. Mình không có mã khuyến mãi đâu ạ.

**[2] Agent** _(2228 ms)_: Dạ em cảm ơn chị Lan. Em đọc lại đơn để chị kiểm tra:
- 2 Phở bò tái size L (Lớn): 130.000đ
- 1 Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng Quận 3: 15.000đ
Tổng cộng: 170.000đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 12 Lê Văn Sỹ, Phường 11, Quận 3
Người nhận: Lan, SĐT: 0901234567

Chị xác nhận giúp em để em lên đơn ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nhé. Cảm ơn em!

**[3] Agent** _(3717 ms)_: Dạ em đã lên đơn cho chị Lan ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: 2 Phở bò tái size L, 1 Trà tắc
Tạm tính: 155.000đ, phí giao 15.000đ, tổng cộng 170.000đ
Giao đến: 12 Lê Văn Sỹ, Phường 11, Quận 3
Thời gian giao dự kiến: 30-45 phút
Thanh toán: tiền mặt khi nhận hàng

Chị giữ mã đơn BNM-1001 và số điện thoại 0901234567 để tra cứu khi cần. Cảm ơn chị đã ủng hộ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 3","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 3","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}]},{"name":"Lan","phone":"0901234567","address":"12 Lê Văn Sỹ, Phường 11, Quận 3"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x pho-bo|L|; 1x tra-tac|| | got 2x pho-bo|L|; 1x tra-tac||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0901234567 | got 0901234567
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 3 | got Quận 3
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 phở bò tái size L (65.000đ/tô), trà tắc 25.000đ, phí giao Quận 3 15.000đ, tạm tính 155.000đ và tổng 170.000đ đều khớp dữ liệu nhà hàng và trạng thái đơn backend (total 170000). Thời gian giao 30-45 phút khớp chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu trả lời rõ ràng. Việc đọc lại đơn trước khi xác nhận là cần thiết, không phải lặp thừa; chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ nêu tên món tiếng Việt._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại đơn ở lượt [2] với tạm tính 155.000đ, phí giao 15.000đ và tổng cộng 170.000đ, khớp yêu cầu._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Khách trả lời 'Dạ đúng rồi, đặt giúp mình nhé' sau khi đọc lại đơn; chatbot chỉ gọi placeOrder sau xác nhận đó._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001, trạng thái chờ xác nhận và thời gian giao dự kiến 30-45 phút._
