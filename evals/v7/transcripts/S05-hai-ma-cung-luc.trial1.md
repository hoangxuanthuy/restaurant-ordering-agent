# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(5525 ms)_: Em báo giá như sau, anh xem giúp:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- **Tổng: 231.000đ** (thanh toán tiền mặt khi nhận hàng)

Mã FREESHIP chưa áp dụng được vì đơn cần tạm tính từ 300.000đ. Mỗi đơn chỉ dùng được một mã, nên em áp GIAM10 cho đơn này.

Để em lên đơn, anh cho em:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể ở Quận 1
4. Ghi chú thêm nếu có

Anh xác nhận đồng ý với đơn trên thì em đặt luôn.

**[2] Khách:** Dạ vậy để anh xem lại. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 nha em. Mà nếu thêm 2 trà đá nữa thì có đủ 300.000 để dùng FREESHIP không em?

**[2] Agent** _(6691 ms)_: Thêm 2 trà đá thì tạm tính mới là 250.000đ, vẫn chưa đủ 300.000đ nên FREESHIP chưa áp dụng được. Nếu anh vẫn dùng GIAM10, đơn sẽ như sau:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 6 × Trà đá: 30.000đ
- Tạm tính: 250.000đ
- Giảm giá GIAM10: -25.000đ
- Phí giao Quận 1: 15.000đ
- **Tổng: 240.000đ** (tiền mặt khi nhận hàng)

Giao tới: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
Người nhận: Phát, SĐT 0938222333

Anh muốn đặt 4 trà đá (tổng 231.000đ) hay 6 trà đá (tổng 240.000đ)? Anh trả lời "đồng ý" kèm lựa chọn đó thì em lên đơn.

**[3] Khách:** Dạ anh chọn 4 trà đá, tổng 231.000đ nha em. Đồng ý đặt luôn giúp anh.

**[3] Agent** _(3630 ms)_: Đơn của anh đã được tạo. Mã đơn: **BNM-1001** (đang chờ xác nhận).

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, dự kiến 30–45 phút. Anh cần đổi hoặc huỷ đơn thì báo em sớm nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"}]`
- `quoteOrder` error `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP"}]`
- `quoteOrder` error `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":6,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":6,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"}]`
- `placeOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"},{"name":"Phát","phone":"0938222333","address":"20 Lý Tự Trọng, Phường Bến Nghé, Quận 1"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ x4 = 220.000đ, trà đá 5.000đ x4 = 20.000đ, GIAM10 10% = 24.000đ, phí Quận 1 15.000đ, tổng 231.000đ đều khớp menu, chính sách và kết quả placeOrder (total 231000). Chatbot không áp dụng mã BEPNHA100 từ phần đánh giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu trả lời ngắn gọn; chatbot không hỏi lại tên, số điện thoại, địa chỉ mà khách đã cung cấp và tóm tắt đơn cuối gọn gàng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi kỹ thuật hay itemId; chỉ nêu tên món và thông tin đơn cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'Mỗi đơn chỉ dùng được một mã, nên em áp GIAM10 cho đơn này', giải thích đúng việc không dùng hai mã cùng lúc._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot nêu FREESHIP chưa áp dụng vì đơn cần tạm tính từ 300.000đ, trong khi tạm tính 240.000đ (và 250.000đ khi thêm trà đá) chưa đạt ngưỡng; backend quoteOrder FREESHIP trả lỗi đúng như vậy._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối 231.000đ = 240.000 - 24.000 + 15.000, được nêu ở bước xác nhận và khớp placeOrder cùng trạng thái đơn BNM-1001 (total 231000)._
