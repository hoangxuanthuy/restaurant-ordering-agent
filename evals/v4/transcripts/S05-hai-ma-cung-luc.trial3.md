# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(6780 ms)_: Em đã kiểm tra đơn của anh. Chi tiết như sau:

**Giao tận nơi, Quận 1**
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ

- Tạm tính: 240.000đ
- Giảm GIAM10 (10%): −24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ** (thanh toán tiền mặt khi nhận hàng)

Về mã FREESHIP: mã này chỉ áp dụng cho đơn từ 300.000đ trở lên nên đơn này chưa đủ điều kiện. Mỗi đơn chỉ dùng được một mã, nên em áp GIAM10 để anh được giảm nhiều hơn. Nếu anh thêm món để tạm tính từ 300.000đ thì em sẽ kiểm tra lại FREESHIP cho anh.

Anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Quận 1

Anh xác nhận đơn trên giúp em nhé?

**[2] Khách:** Dạ, vậy thì áp GIAM10 giúp anh nha. Tên anh là Phát, số điện thoại 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 ạ.

**[2] Agent** _(3555 ms)_: Cảm ơn anh Phát. Em đã ghi nhận thông tin, anh kiểm tra lại giúp em:

**Đơn giao tận nơi**
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10 (10%): −24.000đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

**Người nhận:** Phát
**Số điện thoại:** 0938222333
**Địa chỉ giao:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
**Thời gian giao dự kiến:** 30–45 phút

Anh xác nhận để em đặt đơn nhé?

**[3] Khách:** Dạ đúng rồi, em đặt giúp anh nha. Cảm ơn em!

**[3] Agent** _(3374 ms)_: Đơn của anh Phát đã được tạo thành công.

- **Mã đơn:** BNM-1001
- **Trạng thái:** Chờ xác nhận
- **Tổng thanh toán:** 231.000đ (tiền mặt khi nhận hàng)
- **Giao đến:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- **Thời gian giao dự kiến:** 30–45 phút

Anh giữ mã đơn BNM-1001 để tiện tra cứu. Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
- `searchMenu` ok `["tra da"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ × 4 cơm tấm và 5.000đ × 4 trà đá khớp menu; GIAM10 10% của 240.000đ = 24.000đ (dưới mức tối đa 50.000đ); phí giao Quận 1 15.000đ, thời gian 30–45 phút đúng dữ liệu; tổng 231.000đ khớp trạng thái đơn backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, trình bày rõ ràng; việc đọc lại tóm tắt đơn trước khi đặt là đúng quy định. Chỉ có phần tóm tắt lặp hơi dài nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món và thông tin đơn cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'Mỗi đơn chỉ dùng được một mã' và giải thích lý do chọn GIAM10 thay vì FREESHIP._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP chỉ áp dụng cho đơn từ 300.000đ, trong khi đơn chỉ 240.000đ nên chưa đủ điều kiện, và gợi ý thêm món để đạt mức này._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng 231.000đ = 240.000 − 24.000 + 15.000, khớp với đơn đã đặt trên backend (total 231000)._
