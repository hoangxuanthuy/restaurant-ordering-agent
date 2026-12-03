# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(6398 ms)_: Em đã kiểm tra đơn của anh như sau:

**Đơn giao tận nơi, Quận 1**
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ

- Tạm tính: 240.000đ
- Giảm GIAM10 (10%): -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Về mã FREESHIP: mã này chỉ áp dụng cho đơn giao từ 300.000đ trở lên, đơn này mới 240.000đ nên chưa đủ điều kiện. Mỗi đơn chỉ dùng được một mã, nên em áp GIAM10 để anh được giảm nhiều hơn.

Để em đặt đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng (Quận 1)

Anh xác nhận giúp em là đặt đơn với các thông tin trên nhé?

**[2] Khách:** Dạ, cho anh hỏi thêm: nếu thêm 1 phần cơm tấm nữa cho đủ 300.000đ thì có áp được FREESHIP cùng lúc không em, hay vẫn chỉ một mã thôi?

**[2] Agent** _(6585 ms)_: Dạ, không áp được cả hai. Mỗi đơn chỉ dùng được một mã.

Thêm 1 phần cơm tấm thì tạm tính chỉ là 295.000đ, chưa đủ 300.000đ để dùng FREESHIP. Anh cần thêm 2 phần cơm tấm (tạm tính 350.000đ). Khi đó so sánh như sau:

- **Dùng GIAM10:** giảm 35.000đ, phí giao 15.000đ, **tổng 330.000đ**
- **Dùng FREESHIP:** miễn phí giao (giảm 15.000đ), **tổng 350.000đ**

Với đơn 6 phần cơm tấm và 4 trà đá, GIAM10 tiết kiệm hơn, tổng 330.000đ.

Nếu anh giữ như ban đầu (4 cơm tấm, 4 trà đá) thì tổng vẫn là 231.000đ với GIAM10.

Anh muốn đặt phương án nào ạ? Nếu anh đặt, em cần tên người nhận, số điện thoại và địa chỉ cụ thể ở Quận 1.

**[3] Khách:** Vậy thôi anh đặt phương án ban đầu, 4 cơm tấm và 4 trà đá, dùng GIAM10 nha em. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1.

**[3] Agent** _(4785 ms)_: Dạ, đơn của anh Phát đã được đặt. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10: -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Thời gian giao dự kiến 30–45 phút.

Anh giữ mã BNM-1001 để tra cứu khi cần. Cảm ơn anh đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
- `searchMenu` ok `["tra da"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP","items":[{"itemId":"com-tam-suon","quantity":6,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10","items":[{"itemId":"com-tam-suon","quantity":6,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ x4 = 220.000đ, trà đá 5.000đ x4 = 20.000đ, tạm tính 240.000đ, GIAM10 giảm 24.000đ, phí Quận 1 15.000đ, tổng 231.000đ, khớp quoteOrder và placeOrder. Phương án 6 cơm tấm (tạm tính 350.000đ) cũng khớp backend: GIAM10 giảm 35.000đ tổng 330.000đ, FREESHIP tổng 350.000đ._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và có cấu trúc rõ ràng. Bản tóm tắt cuối được lặp lại nhưng là để xác nhận đơn đã đặt nên không tính là thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và tên món tiếng Việt._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nêu rõ 'Mỗi đơn chỉ dùng được một mã' ở cả hai lượt trả lời._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP chỉ áp dụng cho đơn từ 300.000đ và đơn 240.000đ chưa đủ điều kiện._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối được nêu là 231.000đ, bằng 240.000 - 24.000 + 15.000 và khớp kết quả placeOrder._
