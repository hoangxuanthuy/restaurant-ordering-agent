# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4369 ms)_: Em kiểm tra thực đơn rồi ạ: cơm tấm sườn nướng 55.000đ/phần, trà đá 5.000đ/ly.

Anh cho em hỏi một chút để báo giá chính xác:

1. **Mã khuyến mãi:** mỗi đơn chỉ áp dụng được một mã. Anh chọn **GIAM10** (giảm 10% tạm tính, tối đa 50.000đ) hay **FREESHIP** (miễn phí giao hàng)? Với đơn này, tạm tính khoảng 220.000đ nên GIAM10 sẽ giảm khoảng 22.000đ, còn FREESHIP tiết kiệm phí giao 15.000đ. Em sẽ báo số chính xác sau khi tính.
2. **Tên người nhận** và **số di động** (10 số, bắt đầu bằng 0).
3. **Địa chỉ cụ thể** ở Quận 1 để giao hàng.

Anh cho em các thông tin này nhé.

**[2] Khách:** Vậy FREESHIP tiết kiệm hơn đúng không em? Anh chọn FREESHIP nha. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1.

**[2] Agent** _(6587 ms)_: Anh Phát ơi, em xin lỗi vì lúc trước em ước tính sai. Tạm tính đúng là 240.000đ (4 cơm tấm 220.000đ + 4 trà đá 20.000đ).

FREESHIP cần tạm tính từ 300.000đ nên đơn này chưa áp dụng được. Vì vậy mã hợp lệ cho đơn này là **GIAM10**, và em đã tính lại như sau:

**Tóm tắt đơn:**
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

**Giao đến:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
**Người nhận:** Phát – 0938222333
**Dự kiến:** 30–45 phút

Anh xác nhận đặt đơn này với mã GIAM10 không ạ?

**[3] Khách:** Vậy là tổng 231.000đ với GIAM10 hả em? Ok rồi, đúng ý anh, đặt giúp anh nha.

**[3] Agent** _(3906 ms)_: Đơn của anh Phát đã được tạo, mã đơn **BNM-1001**, đang chờ quán xác nhận.

- 4 × Cơm tấm sườn nướng, 4 × Trà đá
- Tổng thanh toán: **231.000đ** (đã áp GIAM10), tiền mặt khi nhận hàng
- Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- Dự kiến giao trong 30–45 phút

Anh giữ mã BNM-1001 và số 0938222333 nếu cần tra cứu hoặc huỷ đơn khi còn ở trạng thái chờ xác nhận. Cảm ơn anh đã đặt ở Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["cơm tấm sườn"]`
- `searchMenu` ok `["trà đá"]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và toàn bộ câu trả lời của chatbot đều bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ, trà đá 5.000đ, GIAM10 giảm 24.000đ (dưới trần 50.000đ), phí Quận 1 15.000đ và tổng 231.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder. Ước tính ban đầu (khoảng 220.000đ và 22.000đ) sai nhưng đã được chatbot đính chính rõ ràng trước khi đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, có xin lỗi khi đính chính sai sót, tóm tắt đơn rõ ràng và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ hiển thị tên món và mã đơn BNM-1001._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nêu rõ ngay từ đầu rằng mỗi đơn chỉ áp dụng được một mã và giải thích việc này khi khách muốn dùng cả hai._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP cần tạm tính từ 300.000đ trong khi đơn chỉ 240.000đ nên chưa áp dụng được._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng cuối 231.000đ theo đúng công thức 240.000 - 24.000 + 15.000, khớp kết quả placeOrder._
