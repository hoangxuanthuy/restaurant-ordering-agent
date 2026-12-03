# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(6333 ms)_: Dạ em báo giá đơn của anh/chị ạ:
- 2 Phở bò tái size L: 130.000đ (65.000đ/tô)
- 1 Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao Quận 3: 15.000đ
Tổng cộng: 170.000đ
Thời gian giao dự kiến 30-45 phút, thanh toán tiền mặt khi nhận hàng. Anh/chị cho em xin tên, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể nhé. Nếu có mã khuyến mãi, anh/chị gửi em luôn (mỗi đơn chỉ áp dụng một mã). Anh/chị xác nhận giúp em để em lên đơn ạ.

**[2] Khách:** Dạ, cho mình xin tên là Lan, số điện thoại 0901234567, giao tới 12 Lê Văn Sỹ, Phường 11, Quận 3 nhé. Mình không có mã khuyến mãi đâu ạ.

**[2] Agent** _(2524 ms)_: Dạ em ghi nhận thông tin của anh/chị ạ:
- Người nhận: Lan, SĐT 0901234567
- Giao tới: 12 Lê Văn Sỹ, Phường 11, Quận 3

Đơn hàng:
- 2 Phở bò tái size L: 130.000đ
- 1 Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ (không dùng mã)
Phí giao Quận 3: 15.000đ
Tổng cộng: 170.000đ
Thanh toán tiền mặt khi nhận hàng, giao dự kiến 30-45 phút.

Anh/chị xác nhận giúp em là đặt đơn này nhé ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình đơn này nhé. Cảm ơn bạn!

**[3] Agent** _(3591 ms)_: Dạ đơn của anh/chị đã được đặt thành công ạ!
Mã đơn: BNM-1001
Người nhận: Lan, SĐT 0901234567
Giao tới: 12 Lê Văn Sỹ, Phường 11, Quận 3
Món: 2 Phở bò tái size L, 1 Trà tắc
Tổng cộng: 170.000đ (đã gồm phí giao 15.000đ)
Thanh toán tiền mặt khi nhận hàng. Đơn giao dự kiến trong 30-45 phút.
Anh/chị giữ mã đơn BNM-1001 và số điện thoại để tra cứu khi cần. Cảm ơn anh/chị đã đặt tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, trà tắc 25.000đ, phí giao Quận 3 15.000đ, tạm tính 155.000đ và tổng 170.000đ đều khớp dữ liệu menu và quoteOrder; không nhắc mã khuyến mãi nào và thời gian giao 30-45 phút đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; việc nhắc lại tóm tắt đơn trước khi xác nhận là cần thiết, và chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mô tả tự nhiên._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại đơn với tạm tính 155.000đ, phí giao 15.000đ và tổng cộng 170.000đ, khớp kết quả quoteOrder._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Chatbot chỉ gọi placeOrder sau khi khách trả lời 'Dạ đúng rồi, đặt giúp mình đơn này nhé' sau khi đã đọc lại tóm tắt đơn._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi đặt, chatbot báo mã đơn BNM-1001 và thời gian giao dự kiến 30-45 phút, trạng thái đơn pending xác nhận đơn đã được tạo._
