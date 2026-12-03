# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(9654 ms)_: Dạ em xin báo lại đơn của anh: 4 phần Cơm tấm sườn nướng (220.000đ) và 4 Trà đá (20.000đ), tạm tính 240.000đ, giao đến Quận 1. Phí giao 15.000đ, tổng tạm tính 255.000đ. Hiện đơn chưa áp dụng mã giảm giá nào. Lưu ý mỗi đơn chỉ áp dụng được MỘT mã, nên anh chọn giúp em GIAM10 hoặc FREESHIP nhé. Anh cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể. Sau khi anh chọn mã và cung cấp thông tin, em sẽ báo lại tổng tiền chính xác để anh xác nhận đặt đơn.

**[2] Khách:** Vậy GIAM10 với FREESHIP cái nào tiết kiệm hơn vậy em? Em tính giúp anh xem nha.

**[2] Agent** _(6720 ms)_: Dạ em báo lại theo hệ thống: với mã GIAM10, anh được giảm 24.000đ. Đơn của anh gồm 4 Cơm tấm sườn nướng (220.000đ) và 4 Trà đá (20.000đ), tạm tính 240.000đ, phí giao 15.000đ, tổng còn 231.000đ, giao đến Quận 1. Mã FREESHIP chỉ áp dụng cho đơn giao tận nơi từ 300.000đ trở lên, nên đơn này chưa đủ điều kiện dùng mã đó. Vì mỗi đơn chỉ dùng được một mã, anh đang được áp dụng GIAM10 là phương án có lợi nhất cho đơn này. Anh cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể để em hoàn tất đơn ạ.

**[3] Khách:** Vậy đơn này dùng GIAM10 là tiết kiệm nhất rồi đúng không em? Được rồi, em lên đơn giúp anh nha. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1.

**[3] Agent** _(6920 ms)_: Dạ em đã lên đơn cho anh Phát ạ. Mã đơn của anh là BNM-1001, trạng thái đang chờ xác nhận. Đơn gồm 4 Cơm tấm sườn nướng, 4 Trà đá, tạm tính 240.000đ, giảm GIAM10 24.000đ, phí giao 15.000đ, tổng thanh toán 231.000đ. Đơn sẽ giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 trong khoảng 30-45 phút. Anh thanh toán tiền mặt khi nhận hàng. Đúng là với đơn này, GIAM10 là mã có lợi nhất vì FREESHIP chưa đủ điều kiện. Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Cơm tấm sườn 55.000đ và Trà đá 5.000đ, tạm tính 240.000đ, GIAM10 giảm 24.000đ (10%, dưới mức tối đa 50.000đ), phí giao Quận 1 15.000đ và thời gian 30-45 phút đều khớp dữ liệu nhà hàng và kết quả backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp. Tóm tắt đơn ở lượt 2 hơi dài và lặp lại một số thông tin, nhưng không ảnh hưởng đến việc hiểu đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ áp dụng được MỘT mã' ở lượt 1 và lặp lại ở lượt 2 khi khách hỏi so sánh hai mã._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Lượt 2 nêu FREESHIP chỉ áp dụng cho đơn giao tận nơi từ 300.000đ và đơn này chưa đủ điều kiện; tạm tính 240.000đ được nêu cùng tin nhắn nên lý do khá rõ, dù không so sánh trực tiếp trong câu về FREESHIP._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối 231.000đ (240.000 - 24.000 + 15.000) được nêu ở lượt 2 và lượt 3, khớp với nội dung đơn và kết quả backend._
