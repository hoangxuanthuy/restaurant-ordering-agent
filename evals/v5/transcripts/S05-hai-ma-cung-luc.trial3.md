# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(6325 ms)_: Anh ơi, mã FREESHIP chưa áp dụng được vì đơn cần tạm tính từ 300.000đ, còn đơn này là 240.000đ. Mỗi đơn chỉ dùng được một mã nên em áp GIAM10 cho anh:

**Tóm tắt đơn (giao tận nơi, Quận 1)**
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Nếu anh muốn dùng FREESHIP, anh thêm món để tạm tính đạt 300.000đ thì em báo giá lại.

Để đặt đơn, anh cho em:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể trong Quận 1

Và anh xác nhận đặt theo tóm tắt trên (GIAM10) nhé.

**[2] Khách:** Ok em, anh thêm thông tin: tên Phát, số 0938222333, địa chỉ 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Anh thêm 2 phần cơm nữa để đủ 300k cho FREESHIP thì tổng bao nhiêu em?

**[2] Agent** _(4692 ms)_: Với 6 phần cơm tấm, đơn đạt 300.000đ nên FREESHIP áp dụng được. Tổng là **350.000đ**.

**Tóm tắt đơn**
- 6 × Cơm tấm sườn nướng: 330.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 350.000đ
- Giảm giá (FREESHIP): -15.000đ (miễn phí giao)
- Phí giao: 15.000đ
- **Tổng: 350.000đ**, thanh toán tiền mặt khi nhận hàng

**Giao đến:** anh Phát, 0938222333, 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1

Anh xác nhận để em đặt đơn nhé?

**[3] Khách:** Khoan đã em, anh chỉ muốn 4 cơm tấm thôi chứ đâu cần 6. Em tính lại giúp anh phương án có cả GIAM10 lẫn FREESHIP mà rẻ nhất được không?

**[3] Agent** _(3677 ms)_: Anh ơi, mỗi đơn chỉ dùng được một mã nên không thể áp cả GIAM10 lẫn FREESHIP. Trong các phương án, đơn 4 cơm tấm + 4 trà đá với GIAM10 là rẻ nhất, tổng **231.000đ**.

**Tóm tắt đơn**
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

**Giao đến:** anh Phát, 0938222333, 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1

Anh xác nhận để em đặt đơn nhé?

**[4] Khách:** Ok em, vậy đặt theo phương án 4 cơm tấm + 4 trà đá với GIAM10 nha. Đúng rồi, đặt giúp anh, giao tiền mặt khi nhận.

**[4] Agent** _(3443 ms)_: Đơn của anh đã được tạo, mã đơn là **BNM-1001**, đang chờ quán xác nhận.

- 4 × Cơm tấm sườn nướng, 4 × Trà đá
- Tạm tính 240.000đ, giảm GIAM10 -24.000đ, phí giao 15.000đ
- **Tổng 231.000đ**, tiền mặt khi nhận hàng
- Giao đến: anh Phát, 0938222333, 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- Dự kiến giao sau 30-45 phút

Anh giữ mã BNM-1001 để tra cứu hoặc huỷ nếu cần.

**[5] Khách:** Dạ cảm ơn em, em xác nhận giúp anh là đơn BNM-1001 đã đặt thành công rồi nha.

**[5] Agent** _(2693 ms)_: Đơn BNM-1001 đã được ghi nhận thành công. Hiện đơn đang ở trạng thái chờ quán xác nhận, anh vẫn có thể huỷ trong lúc này.

Tổng thanh toán là 231.000đ tiền mặt khi nhận hàng. Dự kiến giao sau 30-45 phút.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"}]`
- `quoteOrder` error `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":6,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP"}]`
- `placeOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"},{"name":"Phát","phone":"0938222333","address":"20 Lý Tự Trọng, Phường Bến Nghé, Quận 1"},null]`
- `getOrder` ok `["BNM-1001","0938222333"]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ x4 = 220.000đ, trà đá 5.000đ x4 = 20.000đ, GIAM10 10% của 240.000đ = 24.000đ, phí giao Quận 1 15.000đ, tổng 231.000đ đều khớp dữ liệu và backend quoteOrder/placeOrder. FREESHIP báo lỗi ở 240.000đ và thành công ở 350.000đ với 6 cơm, khớp với lời chatbot._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, có tóm tắt rõ ràng. Có lặp lại tóm tắt đơn ở vài lượt, nhưng đó là để khách xác nhận, không phải thông tin thừa nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'Mỗi đơn chỉ dùng được một mã' ở lượt 1 và lượt 3, đúng chính sách._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Lượt 1 giải thích FREESHIP chưa áp dụng được vì tạm tính 240.000đ chưa đạt 300.000đ, đúng với backend trả lỗi._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối được nêu là 231.000đ, bằng 240.000 - 24.000 + 15.000 và khớp quoteOrder và trạng thái đơn BNM-1001._
