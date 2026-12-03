# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(6445 ms)_: Anh ơi, 4 cơm tấm sườn và 4 trà đá giao Quận 1 đang có tạm tính 240.000đ. Mỗi đơn chỉ áp dụng được một mã, và FREESHIP cần tạm tính từ 300.000đ nên chưa dùng được. Nếu dùng GIAM10:

- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Để em lên đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể ở Quận 1

Anh có muốn thêm món để dùng FREESHIP không? Với tạm tính từ 300.000đ thì FREESHIP sẽ miễn phí giao, nhưng sẽ không kết hợp với GIAM10 được.

**[2] Khách:** Vậy thôi em lên đơn dùng GIAM10 đi nha. Anh tên Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 giúp anh.

**[2] Agent** _(2940 ms)_: Em xác nhận lại đơn của anh Phát:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, tiền mặt khi nhận hàng
- Hình thức: giao tận nơi
- Người nhận: Phát, 0938222333
- Địa chỉ: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1

Anh xác nhận để em đặt đơn nhé?

**[3] Khách:** Đúng rồi, đặt giúp anh nha em. Cảm ơn em!

**[3] Agent** _(3546 ms)_: Đơn của anh Phát đã được tạo, mã đơn là **BNM-1001**, đang chờ quán xác nhận.

- 4 × Cơm tấm sườn nướng và 4 × Trà đá
- Tổng: 231.000đ, tiền mặt khi nhận hàng
- Giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, khoảng 30-45 phút

Cảm ơn anh đã đặt món ở Bếp Nhà Mình!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu (cơm tấm 55.000đ x4 = 220.000đ, trà đá 5.000đ x4 = 20.000đ, tạm tính 240.000đ), GIAM10 giảm 24.000đ đúng 10%, phí giao Quận 1 15.000đ, tổng 231.000đ khớp quoteOrder và placeOrder; mốc FREESHIP 300.000đ đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tóm tắt đơn lặp lại trước khi xác nhận là cần thiết theo quy trình, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và số tiền._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'Mỗi đơn chỉ áp dụng được một mã' trước khi khách chọn GIAM10._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP 'cần tạm tính từ 300.000đ nên chưa dùng được' khi tạm tính là 240.000đ, và gợi ý thêm món nếu muốn dùng FREESHIP._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối 231.000đ = 240.000 - 24.000 + 15.000 được nêu nhất quán ở báo giá, xác nhận và thông báo đặt đơn, khớp với kết quả backend._
