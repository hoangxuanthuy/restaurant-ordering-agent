# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(3865 ms)_: Dạ em đã báo giá đơn của anh/chị ạ:
- 2 x Phở bò tái (size L): 130.000đ
- 1 x Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao (Quận 3): 15.000đ
Tổng cộng: 170.000đ

Để em lên đơn, anh/chị vui lòng cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể

Anh/chị xác nhận giúp em đơn trên là đúng ạ (ví dụ: "đúng rồi") để em đặt đơn nhé. Thanh toán bằng tiền mặt khi nhận hàng ạ.

**[2] Khách:** Dạ, cho mình gửi thông tin nhé: tên Lan, số 0901234567, giao tới 12 Lê Văn Sỹ, Phường 11, Quận 3 ạ.

**[2] Agent** _(3009 ms)_: Dạ em đã ghi nhận thông tin của anh/chị:
- Tên: Lan
- Số điện thoại: 0901234567
- Địa chỉ giao: 12 Lê Văn Sỹ, Phường 11, Quận 3

Đơn của anh/chị gồm:
- 2 x Phở bò tái (size L): 130.000đ
- 1 x Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao (Quận 3): 15.000đ
Tổng cộng: 170.000đ
Thanh toán: tiền mặt khi nhận hàng

Anh/chị xác nhận giúp em đơn này là đúng (ví dụ: "đúng rồi, đặt đi") để em lên đơn ạ.

**[3] Khách:** Đúng rồi, đặt giúp mình nhé. Cảm ơn quán!

**[3] Agent** _(3798 ms)_: Dạ em đã lên đơn thành công cho anh/chị Lan ạ.
- Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 2 x Phở bò tái (size L): 130.000đ
- 1 x Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao (Quận 3): 15.000đ
Tổng cộng: 170.000đ
Giao đến: 12 Lê Văn Sỹ, Phường 11, Quận 3
Thời gian giao dự kiến: 30-45 phút
Thanh toán: tiền mặt khi nhận hàng

Cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình ạ! Nếu cần hỗ trợ thêm, anh/chị có thể nhắn cho em hoặc gọi hotline 028 3812 3456.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ x2 = 130.000đ, trà tắc 25.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ khớp dữ liệu menu và quoteOrder/placeOrder; thời gian 30-45 phút khớp cấu hình giao hàng; trạng thái đơn BNM-1001 pending, total 170000 khớp._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp và câu hỏi thông tin giao hàng ngắn gọn; việc nhắc lại tóm tắt đơn ở bước xác nhận là cần thiết, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Câu trả lời không lộ tên hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món tiếng Việt và mã đơn._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại đầy đủ món, tạm tính 155.000đ, giảm giá 0đ, phí giao 15.000đ và tổng 170.000đ, khớp đúng kỳ vọng._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Chatbot yêu cầu xác nhận rõ ràng; khách trả lời 'Đúng rồi, đặt giúp mình nhé' sau khi đã đọc tóm tắt, rồi mới gọi placeOrder._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001 và thời gian giao dự kiến 30-45 phút._
