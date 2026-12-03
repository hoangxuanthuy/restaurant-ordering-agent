# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(5136 ms)_: Dạ, anh đặt 4 cơm tấm sườn nướng và 4 trà đá giao Quận 1 ạ. Tuy nhiên mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi, nên anh chọn giúp em một trong hai mã: GIAM10 (giảm 10% tạm tính cho đơn từ 200.000đ, tối đa 50.000đ) hoặc FREESHIP (miễn phí giao hàng cho đơn từ 300.000đ). Anh cho em biết anh chọn mã nào nhé, em sẽ báo giá chính xác để anh xem.

**[2] Khách:** Vậy mã nào tiết kiệm hơn hả em? Em tính giúp anh giá cả hai trường hợp rồi anh chọn mã rẻ hơn nha.

**[2] Agent** _(5620 ms)_: Dạ, em báo giá với mã GIAM10 như sau ạ:
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- Tổng cộng: 231.000đ (thanh toán tiền mặt khi nhận hàng)

Anh muốn so sánh với FREESHIP thì em báo giá thêm phương án đó cho anh xem nhé. Để đặt đơn, anh cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ.

**[3] Khách:** Dạ em báo thêm giá với FREESHIP giúp anh luôn nha. Anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 ạ.

**[3] Agent** _(3733 ms)_: Dạ, FREESHIP chỉ áp dụng cho đơn giao tận nơi có tạm tính từ 300.000đ, còn đơn hiện tại của anh là 240.000đ nên chưa đủ điều kiện ạ. Anh có thể thêm món để đạt mức này, và em sẽ báo giá lại để anh so sánh. Nếu anh giữ nguyên đơn, phương án GIAM10 đã báo ở trên là 231.000đ (đã gồm phí giao 15.000đ). Anh cho em biết anh chọn phương án nào nhé. Nếu chọn GIAM10, em sẽ đọc lại đơn để anh xác nhận, với thông tin: anh Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1.

**[4] Khách:** Vậy anh chọn GIAM10 nha em, giá 231.000đ thì ok. Em đọc lại đơn giúp anh xem đúng chưa nhé.

**[4] Agent** _(3752 ms)_: Dạ, em đọc lại đơn của anh:
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- Tổng cộng: 231.000đ, thanh toán tiền mặt khi nhận hàng

Người nhận: anh Phát, số điện thoại 0938222333
Giao tới: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1

Anh xác nhận giúp em là đơn này đúng rồi thì em đặt ngay nhé ạ?

**[5] Khách:** Dạ đúng rồi em, đặt giúp anh luôn nha.

**[5] Agent** _(4125 ms)_: Dạ, đơn của anh đã được đặt thành công ạ.
- Mã đơn: BNM-1001 (đang chờ xác nhận)
- Cơm tấm sườn nướng x4 và Trà đá x4
- Tạm tính: 240.000đ, giảm GIAM10: -24.000đ, phí giao: 15.000đ
- Tổng cộng: 231.000đ, thanh toán tiền mặt khi nhận hàng
- Giao tới: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, dự kiến 30-45 phút

Cảm ơn anh Phát đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ x4 = 220.000đ, trà đá 5.000đ x4 = 20.000đ, tạm tính 240.000đ, GIAM10 giảm 24.000đ, phí giao Quận 1 15.000đ, tổng 231.000đ; khớp với quoteOrder GIAM10 và placeOrder ok. Việc FREESHIP không đủ điều kiện khớp với lỗi quoteOrder và ngưỡng 300.000đ trong dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các lượt trả lời lịch sự, rõ ràng; việc đọc lại đơn trước khi đặt là yêu cầu bắt buộc nên không tính là lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ nêu tên món và tên món tiếng Việt._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi' ngay từ lượt đầu và nhắc lại khi khách hỏi so sánh._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP chỉ áp dụng khi tạm tính từ 300.000đ, đơn hiện tại 240.000đ nên chưa đủ điều kiện._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối 231.000đ đúng bằng 240.000 - 24.000 + 15.000 và khớp với kết quả quoteOrder và placeOrder._
