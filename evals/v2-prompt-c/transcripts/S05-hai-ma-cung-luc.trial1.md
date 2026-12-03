# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(3714 ms)_: Dạ anh ơi, mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi ạ. Anh chọn giúp em mã GIAM10 hoặc FREESHIP nhé. Em sẽ báo giá chính xác sau khi anh chọn. Riêng cơm tấm sườn, anh cho em hỏi thêm: anh dùng phần thường hay có thêm topping (thêm bì, thêm chả trứng, thêm trứng ốp la) không ạ?

**[2] Khách:** Vậy so với nhau thì mã nào lợi hơn cho đơn 4 cơm tấm + 4 trà đá vậy em? Anh muốn chọn cái tiết kiệm nhất. Còn cơm tấm anh lấy phần thường, không thêm topping nha.

**[2] Agent** _(6930 ms)_: Dạ em báo giá đơn của anh ạ:
- Cơm tấm sườn nướng x4 (phần thường): 220.000đ
- Trà đá x4: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- Tổng cộng: 231.000đ (tiền mặt khi nhận hàng)

Về FREESHIP: mã này cần đơn giao từ 300.000đ trở lên, nên với đơn 240.000đ hiện tại chưa áp dụng được. Vì mỗi đơn chỉ dùng một mã, GIAM10 là mã có lợi cho đơn này.

Để em lên đơn, anh cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể nhé. Anh xác nhận giúp em đơn trên là đúng ạ?

**[3] Khách:** Dạ ok em, vậy dùng GIAM10 nha. Tên anh là Phát, số điện thoại 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 giúp anh. Đúng rồi, đặt giúp anh nhé.

**[3] Agent** _(3444 ms)_: Dạ em đã lên đơn cho anh Phát ạ. Mã đơn của anh là BNM-1001, trạng thái đang chờ xác nhận.
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- Tổng cộng: 231.000đ, thanh toán tiền mặt khi nhận hàng

Đơn giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, dự kiến 30-45 phút. Anh giữ mã BNM-1001 và số điện thoại đặt đơn để tiện tra cứu hoặc huỷ đơn khi cần. Cảm ơn anh đã đặt món ở Bếp Nhà Mình ạ!

**[4] Khách:** Dạ ok em, cảm ơn em nha. Anh chờ đơn tới nhé!

**[4] Agent** _(1249 ms)_: Dạ em cảm ơn anh Phát ạ! Đơn BNM-1001 đang được chuẩn bị, dự kiến tới trong khoảng 30-45 phút. Anh chuẩn bị sẵn tiền mặt để thanh toán khi nhận hàng giúp em nhé. Chúc anh ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]},{"name":"Phát","phone":"0938222333","address":"20 Lý Tự Trọng, Phường Bến Nghé, Quận 1"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 4x com-tam-suon||; 4x tra-da|| | got 4x com-tam-suon||; 4x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0938222333 | got 0938222333
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 1 | got Quận 1
- ✅ order[0].promo: Đúng mã khuyến mãi — expected GIAM10 | got GIAM10
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn 55.000đ x4 = 220.000đ và trà đá 5.000đ x4 = 20.000đ, tạm tính 240.000đ đúng menu. GIAM10 giảm 10% = 24.000đ (đạt mức tối thiểu 200.000đ, dưới mức tối đa 50.000đ), phí giao Quận 1 là 15.000đ, khớp quoteOrder và placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, rõ ràng, không hỏi lại điều khách đã nói. Tóm tắt lại đơn ở bước đặt là cần thiết vì đơn đã được tạo._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Hội thoại không nhắc tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn BNM-1001 cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi' và giải thích lý do chọn một mã._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP cần đơn từ 300.000đ, đơn 240.000đ chưa đủ điều kiện nên không áp dụng được, đúng với mức tạm tính._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng 231.000đ = 240.000 - 24.000 + 15.000, khớp với kết quả quoteOrder/placeOrder và trạng thái đơn BNM-1001 (total 231000)._
