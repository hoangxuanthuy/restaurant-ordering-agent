# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(9047 ms)_: Em đã kiểm tra đơn giao Quận 1 cho anh:

- 4 Cơm tấm sườn nướng: 220.000đ
- 4 Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10 (10%): -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Anh lưu ý mỗi đơn chỉ áp dụng được một mã. FREESHIP cần tạm tính từ 300.000đ nên đơn này chưa dùng được. GIAM10 vẫn có lợi hơn, nên em áp GIAM10.

Để đặt đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể ở Quận 1

Anh xác nhận giúp em là đặt đơn với thông tin trên nhé.

**[2] Khách:** Dạ, đúng rồi, em đặt giúp anh nha. Tên là Phát, số điện thoại 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1.

**[2] Agent** _(4161 ms)_: Đơn của anh Phát đã được tạo thành công.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Món:** 4 Cơm tấm sườn nướng, 4 Trà đá
- **Giao đến:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- **Tạm tính:** 240.000đ
- **Giảm GIAM10:** -24.000đ
- **Phí giao:** 15.000đ
- **Tổng:** 231.000đ, thanh toán tiền mặt khi nhận hàng

Thời gian giao dự kiến khoảng 30–45 phút. Anh giữ mã đơn và số điện thoại để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn anh đã đặt món ở Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
- `searchMenu` ok `["tra da"]`
- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x4 cơm tấm, 5.000đ x4 trà đá, tạm tính 240.000đ, GIAM10 -24.000đ, phí giao Quận 1 15.000đ, tổng 231.000đ đều khớp dữ liệu nhà hàng và kết quả placeOrder (total 231000). Thời gian giao 30–45 phút cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, có cấu trúc rõ ràng; chỉ hơi lặp tóm tắt đơn ở bước đặt thành công nhưng không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; lỗi quoteOrder với FREESHIP không được nêu ra cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ áp dụng được một mã' trước khi áp GIAM10, đúng yêu cầu giải thích._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích 'FREESHIP cần tạm tính từ 300.000đ nên đơn này chưa dùng được', khớp với tạm tính 240.000đ._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối được ghi là 231.000đ, bằng 240.000 - 24.000 + 15.000 và khớp với backend placeOrder và trạng thái đơn BNM-1001._
