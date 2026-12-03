# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **92.5** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(6292 ms)_: Anh ơi, mỗi đơn chỉ áp dụng được một mã khuyến mãi, và FREESHIP cần tạm tính từ 300.000đ. Đơn này tạm tính 240.000đ nên em chỉ áp dụng được GIAM10.

**Báo giá (giao tận nơi, Quận 1):**
- 4 × Cơm tấm sườn nướng: 220.000đ (55.000đ/phần)
- 4 × Trà đá: 20.000đ (5.000đ/phần)
- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Nếu anh đồng ý, anh cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể trong Quận 1

Anh xác nhận giúp em "đồng ý" để em đặt đơn nhé.

**[2] Khách:** Vậy thêm đơn nào để đủ 300.000đ thì được FREESHIP không em? Hay là anh thêm đồ gì đó để tối ưu hơn?

**[2] Agent** _(8400 ms)_: Anh ơi, em gợi ý thế này:

**Thêm để đủ 300.000đ:** tạm tính hiện là 240.000đ, nên cần thêm ít nhất 60.000đ. Một vài gợi ý từ thực đơn:
- Bánh xèo tôm thịt (65.000đ)
- Bún bò Huế (60.000đ, size M)
- Mì Quảng tôm thịt (60.000đ)
- Cơm thêm (10.000đ) hoặc Trà tắc (25.000đ) nếu anh muốn thêm nước

**Lưu ý:** Mỗi đơn chỉ dùng một mã. Với đơn trên 300.000đ, GIAM10 vẫn có thể giúp anh tiết kiệm hơn FREESHIP, nên anh giữ GIAM10 sẽ thường lợi hơn. Em không tự tính được số tiền, nên nếu anh chọn thêm món nào, em sẽ báo giá cả hai mã để anh so sánh chính xác.

Anh muốn thêm món nào hoặc giữ nguyên đơn 4 cơm tấm và 4 trà đá với GIAM10?

**[3] Khách:** Vậy anh thêm 1 bánh xèo tôm thịt (65.000đ) nữa nha, đơn thành 305.000đ. Em báo giá giúp anh cả hai mã GIAM10 và FREESHIP để anh so sánh xem bên nào rẻ hơn nhé.

**[3] Agent** _(4720 ms)_: Anh ơi, với đơn 4 cơm tấm sườn, 4 trà đá và 1 bánh xèo tôm thịt (giao Quận 1), GIAM10 rẻ hơn:

**Dùng GIAM10 (Báo giá):**
- Tạm tính: 305.000đ
- Giảm giá 10%: -30.500đ
- Phí giao: 15.000đ
- **Tổng: 289.500đ**

**Dùng FREESHIP (Báo giá):**
- Tạm tính: 305.000đ
- Miễn phí giao: -15.000đ
- **Tổng: 305.000đ**

Anh chọn GIAM10 sẽ tiết kiệm thêm 15.500đ. Thanh toán tiền mặt khi nhận hàng.

Anh chọn mã nào, rồi cho em xin tên người nhận, số di động (10 số, bắt đầu bằng 0) và địa chỉ giao cụ thể ở Quận 1 nhé.

**[4] Khách:** Ok vậy anh chọn GIAM10 nha, đơn 289.500đ. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Đặt giúp anh nhé.

**[4] Agent** _(3738 ms)_: Đơn của anh Phát đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- 1 × Bánh xèo tôm thịt: 65.000đ
- Tạm tính: 305.000đ
- Giảm giá GIAM10: -30.500đ
- Phí giao: 15.000đ
- **Tổng: 289.500đ**, thanh toán tiền mặt khi nhận hàng

Giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, dự kiến 30–45 phút. Nếu cần huỷ, anh cho em mã đơn và số điện thoại đã đặt.

**[5] Khách:** Dạ cảm ơn em nhiều nha! Em cho anh xin lại mã đơn để anh theo dõi với.

**[5] Agent** _(1661 ms)_: Dạ, mã đơn của anh là **BNM-1001**. Anh theo dõi bằng mã này cùng số điện thoại 0938222333 nhé. Cảm ơn anh đã đặt ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"}]`
- `quoteOrder` error `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP"}]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]},{"itemId":"banh-xeo","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]},{"itemId":"banh-xeo","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP"}]`
- `placeOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]},{"itemId":"banh-xeo","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"},{"name":"Phát","phone":"0938222333","address":"20 Lý Tự Trọng, Phường Bến Nghé, Quận 1"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ❌ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 4x com-tam-suon||; 4x tra-da|| | got 4x com-tam-suon||; 4x tra-da||; 1x banh-xeo||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0938222333 | got 0938222333
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 1 | got Quận 1
- ✅ order[0].promo: Đúng mã khuyến mãi — expected GIAM10 | got GIAM10
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách sử dụng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Món, giá, size, các mã GIAM10/FREESHIP, phí giao Quận 1 (15.000đ), thời gian giao 30–45 phút và tổng 289.500đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder trong nhật ký; mã đơn BNM-1001 khớp trạng thái cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc báo giá dễ đọc; chỉ hơi dài ở lượt 2 nhưng không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nói về món, giá và mã đơn cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ áp dụng được một mã khuyến mãi' ở lượt 1 và nhắc lại ở lượt 2 khi khách hỏi dùng cả hai mã._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Lượt 1 giải thích FREESHIP cần tạm tính từ 300.000đ trong khi đơn chỉ 240.000đ nên không áp dụng được, đúng với lý do cần giải thích._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Lượt 1 báo đúng tổng 231.000đ (240.000 - 24.000 + 15.000) khớp phép tính và quote. Sau đó khách thêm bánh xèo nên đơn đặt cuối là 289.500đ, khớp backend; việc đổi tổng là do khách thay đổi giỏ hàng chứ không phải lỗi tính toán._
