# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **94.3** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(10242 ms)_: Dạ, em báo giá đơn của anh như sau:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10 (10%): -24.000đ
- Phí giao Quận 1: 15.000đ
- **Tổng: 231.000đ** (thanh toán tiền mặt khi nhận hàng)

Về mã FREESHIP: mỗi đơn chỉ dùng được một mã, và FREESHIP áp dụng cho đơn từ 300.000đ. Nên em áp GIAM10 cho đơn này. Nếu anh muốn dùng FREESHIP thì đơn cần tạm tính từ 300.000đ, anh có thể thêm món.

Để em lên đơn, anh cho em:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Quận 1
4. Cơm tấm có cần thêm gì không (thêm bì, chả trứng, trứng ốp la), hay để như mặc định?

Anh xác nhận giúp em đơn trên là đúng ý anh thì em đặt luôn nha.

**[2] Khách:** Vậy à, tiếc quá. Thôi em cứ áp GIAM10 đi, nhưng anh muốn thêm 1 phần cơm nữa để đủ 300k, dùng FREESHIP được không em? Với lại đơn có tạm tính 300k thì tổng tiền sẽ là bao nhiêu vậy?

**[2] Agent** _(9267 ms)_: Dạ, em kiểm tra lại thì có hai điểm cần anh xem:

- **Không dùng được cả GIAM10 lẫn FREESHIP** vì mỗi đơn chỉ áp một mã.
- Thêm 1 cơm tấm sườn (4 → 5 phần) thì tạm tính là 295.000đ, vẫn chưa đủ 300.000đ. Cần thêm 1 trà đá nữa.

Nếu anh chọn **5 cơm tấm sườn + 5 trà đá** và dùng FREESHIP:
- Tạm tính: 300.000đ
- Giảm FREESHIP (miễn phí giao): -15.000đ
- Phí giao Quận 1: 0đ (đã miễn)
- **Tổng: 300.000đ**, thanh toán tiền mặt khi nhận hàng

Còn nếu giữ 4 cơm tấm + 4 trà và dùng GIAM10 thì tổng là 231.000đ như em báo lúc nãy, rẻ hơn.

Anh muốn đi theo phương án nào? Nếu chọn 5 cơm + 5 trà, anh cho em tên, số điện thoại và địa chỉ giao hàng ở Quận 1 nha. Với lại anh muốn thêm 1 phần "cơm" là cơm tấm sườn hay chén cơm trắng (10.000đ) ạ?

**[3] Khách:** Vậy thôi em, anh chọn 4 cơm tấm sườn + 4 trà đá với GIAM10 như lúc đầu, tổng 231k cho rẻ nha. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 giúp anh nhé.

**[3] Agent** _(4194 ms)_: Dạ, em đọc lại đơn để anh kiểm tra:

**Món:**
- 4 × Cơm tấm sườn nướng (không thêm topping)
- 4 × Trà đá

**Thanh toán:**
- Tạm tính: 240.000đ
- Giảm GIAM10 (10%): -24.000đ
- Phí giao Quận 1: 15.000đ
- **Tổng: 231.000đ**, tiền mặt khi nhận hàng

**Giao hàng:**
- Người nhận: Phát
- SĐT: 0938222333
- Địa chỉ: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- Dự kiến giao sau 30–45 phút

Anh xác nhận giúp em để em lên đơn nha?

**[4] Khách:** Dạ đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[4] Agent** _(5511 ms)_: Dạ, đơn của anh Phát đã được tạo.

- **Mã đơn:** BNM-1001
- **Trạng thái:** chờ xác nhận
- **Món:** 4 × Cơm tấm sườn nướng, 4 × Trà đá
- **Tổng:** 231.000đ (đã áp GIAM10), tiền mặt khi nhận hàng
- **Giao đến:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- **Thời gian giao dự kiến:** 30–45 phút

Anh giữ mã đơn BNM-1001 để tra cứu khi cần. Cảm ơn anh đã đặt ở Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
- `searchMenu` ok `["tra da"]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP","items":[{"itemId":"com-tam-suon","quantity":5,"options":[]},{"itemId":"tra-da","quantity":5,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món, tạm tính 240.000đ, GIAM10 -24.000đ, phí giao 15.000đ và tổng 231.000đ đều khớp dữ liệu và kết quả placeOrder. Tuy nhiên, ở phương án 5 cơm + 5 trà, chatbot ghi tạm tính 300.000đ, 'Giảm FREESHIP -15.000đ', 'Phí giao 0đ' và tổng 300.000đ. Các dòng này không cộng khớp (300.000 - 15.000 ≠ 300.000), nên báo giá có sai sót về số liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, dễ hiểu. Có lặp lại vài thông tin (ví dụ đọc lại đơn nhiều lần), nhưng không hỏi lại điều khách đã cung cấp và không quá dài dòng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ dùng được một mã' và 'Không dùng được cả GIAM10 lẫn FREESHIP vì mỗi đơn chỉ áp một mã'._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP áp dụng cho đơn từ 300.000đ trong khi đơn 4 cơm + 4 trà chỉ đạt 240.000đ, nên không dùng được và gợi ý thêm món nếu muốn._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng cuối 231.000đ (240.000 - 24.000 + 15.000), khớp kết quả quoteOrder và trạng thái đơn BNM-1001 (total 231000)._
