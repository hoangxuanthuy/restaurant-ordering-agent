# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(6603 ms)_: Dạ em báo giá cho anh như sau ạ:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ

- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**

Mã FREESHIP cần tạm tính từ 300.000đ nên chưa áp được cho đơn này. Mỗi đơn chỉ dùng một mã, nên em áp GIAM10 vì đang lợi hơn.

Để đặt đơn, anh cho em xin:
- Tên người nhận
- Số điện thoại di động (10 chữ số, bắt đầu bằng 0)
- Địa chỉ giao cụ thể ở Quận 1

Anh xác nhận giúp em là đặt đơn này với thanh toán tiền mặt khi nhận hàng nhé?

**[2] Khách:** Dạ ừm, vậy thôi anh cần tiết kiệm nhất. Anh tên Phát, số 0938222333, giao 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Đúng rồi, đặt giúp anh đơn này, thanh toán tiền mặt khi nhận hàng nha.

**[2] Agent** _(4264 ms)_: Dạ em đã đặt đơn xong cho anh Phát ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng
- Đơn sẽ giao trong khoảng 30–45 phút tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1.

Anh giữ mã đơn để tra cứu nếu cần ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"}]`
- `quoteOrder` error `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP"}]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 4 cơm tấm sườn (55.000đ/phần) và 4 trà đá (5.000đ/ly), tạm tính 240.000đ, giảm GIAM10 24.000đ (10%, dưới mức tối đa 50.000đ), phí giao Quận 1 15.000đ và tổng 231.000đ đều khớp dữ liệu và kết quả placeOrder. Thời gian giao 30–45 phút cũng đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, trình bày rõ ràng bằng danh sách và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ nhắc mã khuyến mãi và mã đơn cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'Mỗi đơn chỉ dùng một mã, nên em áp GIAM10 vì đang lợi hơn' trước khi khách xác nhận._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích 'Mã FREESHIP cần tạm tính từ 300.000đ nên chưa áp được cho đơn này', phù hợp với tạm tính 240.000đ đã báo và kết quả quoteOrder với FREESHIP báo lỗi._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng 231.000đ, đúng bằng 240.000 - 24.000 + 15.000 và khớp với tổng đơn BNM-1001 trong trạng thái cuối._
