# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(4552 ms)_: Dạ em xin tóm tắt đơn của anh/chị ạ:
- 2 Phở bò tái size L: 130.000đ
- 1 Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao Quận 3: 15.000đ
Tổng cộng: 170.000đ
Thanh toán tiền mặt khi nhận hàng.

Anh/chị vui lòng cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể. Nếu anh/chị có mã khuyến mãi thì cũng báo em nhé. Anh/chị xác nhận giúp em đặt đơn này ạ?

**[2] Khách:** Dạ, tên mình là Lan, số điện thoại 0901234567, địa chỉ 12 Lê Văn Sỹ, Phường 11, Quận 3 nhé. Mình không có mã khuyến mãi đâu, bạn đặt giúp mình nha.

**[2] Agent** _(3705 ms)_: Dạ, đơn của anh/chị đã được ghi nhận ạ.
Mã đơn: BNM-1001 (đang chờ xác nhận)
Người nhận: Lan - 0901234567
Địa chỉ: 12 Lê Văn Sỹ, Phường 11, Quận 3
Món: 2 Phở bò tái size L, 1 Trà tắc
Tổng cộng: 170.000đ (đã gồm phí giao 15.000đ)
Thời gian giao dự kiến: 30-45 phút
Anh/chị thanh toán tiền mặt khi nhận hàng nhé.
Cảm ơn anh/chị đã đặt tại Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ x2 = 130.000đ, trà tắc 25.000đ, tạm tính 155.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ; khớp menu, bảng phí giao và kết quả quoteOrder/placeOrder. Không có mã khuyến mãi nào được áp dụng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại, địa chỉ) và không lặp lại thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đã đọc tóm tắt đơn với tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, đúng với quoteOrder._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Sau khi đọc tóm tắt, khách trả lời cung cấp thông tin giao hàng và nhờ 'bạn đặt giúp mình nha', đây là xác nhận rõ ràng; placeOrder chỉ được gọi sau đó._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001 và thời gian giao dự kiến 30-45 phút, khớp trạng thái đơn và dữ liệu nhà hàng._
