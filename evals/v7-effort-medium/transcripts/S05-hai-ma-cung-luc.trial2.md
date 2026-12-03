# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(7184 ms)_: Em xin lỗi anh, mỗi đơn chỉ áp dụng được một mã khuyến mãi. Với đơn này, FREESHIP chưa đủ điều kiện (tạm tính phải từ 300.000đ), nên anh dùng GIAM10 là phù hợp nhất.

Tóm tắt đơn:
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng
- Hình thức: giao tận nơi, Quận 1 (khoảng 30–45 phút)

Để em lên đơn, anh cho em:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể để giao

Anh xác nhận giúp em đúng bản tóm tắt trên (áp GIAM10, tổng 231.000đ) thì em đặt luôn nha.

**[2] Khách:** Dạ em, anh tên Phát, số 0938222333, giao về 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 nha. Đúng bản tóm tắt đó rồi, đặt giúp anh luôn nha em.

**[2] Agent** _(3585 ms)_: Đơn của anh đã được tạo, mã đơn là **BNM-1001**, đang chờ xác nhận.

- 4 × Cơm tấm sườn nướng
- 4 × Trà đá
- Tổng: **231.000đ** (đã áp GIAM10), tiền mặt khi nhận hàng
- Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- Dự kiến giao sau khoảng 30–45 phút

Anh cần hỗ trợ gì thêm thì nhắn em nha.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 4 × 55.000đ cơm tấm và 4 × 5.000đ trà đá khớp menu, GIAM10 giảm 24.000đ đúng 10% (dưới mức tối đa 50.000đ), phí giao Quận 1 là 15.000đ, và tổng 231.000đ khớp kết quả placeOrder và trạng thái đơn BNM-1001._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có tóm tắt đơn ngắn gọn và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu tên món và mã đơn cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ "mỗi đơn chỉ áp dụng được một mã khuyến mãi" và giải thích vì sao chọn GIAM10._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP chưa đủ điều kiện vì tạm tính phải từ 300.000đ, trong khi đơn chỉ có 240.000đ._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot nêu tạm tính 240.000đ, giảm 24.000đ, phí giao 15.000đ và tổng cuối 231.000đ, khớp với công thức và backend._
