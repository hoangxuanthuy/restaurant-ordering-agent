# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(9325 ms)_: Em đã kiểm tra đơn của anh như sau:

**Đơn giao tận nơi, Quận 1**
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10 (10%): -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Mã **FREESHIP** chưa áp dụng được vì đơn giao tận nơi cần tạm tính từ 300.000đ. Đơn hiện là 240.000đ.

Để đặt đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể ở Quận 1

Anh xác nhận giúp em đơn trên là đúng để em lên đơn luôn nha.

**[2] Khách:** Vậy để anh thêm 1 phần cơm tấm nữa cho đủ 300k thì có freeship không em? Hay thôi anh cứ giữ 4 phần như cũ.

**[2] Agent** _(7973 ms)_: Thêm 1 phần cơm tấm thì chưa đủ. Tạm tính sẽ là 295.000đ, chưa tới 300.000đ nên chưa được freeship.

Nếu muốn freeship, anh có thể tăng lên 5 cơm tấm và 5 trà đá:
- 5 × Cơm tấm sườn nướng: 275.000đ
- 5 × Trà đá: 25.000đ
- Tạm tính: 300.000đ
- Miễn phí giao (FREESHIP)
- **Tổng: 300.000đ**, tiền mặt khi nhận hàng

Cách này tốn hơn phương án 4 phần có GIAM10 (231.000đ), và mỗi đơn chỉ dùng được một mã nên không thể dùng cả hai.

Anh muốn giữ 4 phần với GIAM10 (231.000đ) hay đổi sang 5 phần với FREESHIP (300.000đ)? Anh cho em xin thêm tên, số điện thoại và địa chỉ giao ở Quận 1 để em lên đơn.

**[3] Khách:** Vậy anh giữ 4 phần với GIAM10 nha, 231.000đ là ổn rồi. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 em nhé.

**[3] Agent** _(3146 ms)_: Em đọc lại đơn để anh kiểm tra:

**Người nhận:** Phát – 0938222333
**Giao tới:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
**Hình thức:** Giao tận nơi, thanh toán tiền mặt khi nhận hàng

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10: -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**

Anh xác nhận giúp em (có/không) để em lên đơn nha.

**[4] Khách:** Đúng rồi, đặt giúp anh nha em. Cảm ơn em!

**[4] Agent** _(3900 ms)_: Đơn của anh Phát đã được đặt thành công.

**Mã đơn: BNM-1001** (đang chờ xác nhận)
- 4 × Cơm tấm sườn nướng
- 4 × Trà đá
- Tổng thanh toán: **231.000đ** tiền mặt khi nhận hàng
- Giao tới: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- Thời gian giao dự kiến: 30–45 phút

Cảm ơn anh đã đặt tại Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
- `searchMenu` ok `["tra da"]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và toàn bộ hội thoại của chatbot dùng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x4 cơm tấm và 5.000đ x4 trà đá đúng dữ liệu, tạm tính 240.000đ, GIAM10 giảm 24.000đ, phí Quận 1 15.000đ, tổng 231.000đ khớp backend. Phương án 5 phần 300.000đ cũng khớp, và thời gian giao 30-45 phút đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có tóm tắt đơn để khách xác nhận trước khi đặt đúng quy trình. Phần nhắc lại thông tin chỉ ở mức cần thiết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nêu tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ dùng mã khuyến mãi và thông tin đơn cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot giải thích rõ: "mỗi đơn chỉ dùng được một mã nên không thể dùng cả hai"._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot nói FREESHIP chưa áp dụng được vì đơn giao tận nơi cần tạm tính từ 300.000đ, đơn hiện là 240.000đ. Backend cũng trả lỗi với FREESHIP ở 4 phần._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối được ghi 231.000đ, bằng 240.000 - 24.000 + 15.000, và backend placeOrder ghi nhận total 231000._
