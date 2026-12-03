# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(7055 ms)_: Anh ơi, mã FREESHIP chỉ áp dụng cho đơn từ 300.000đ, còn đơn này tạm tính 240.000đ nên em chưa áp được. Mỗi đơn cũng chỉ dùng được một mã.

Với GIAM10, báo giá như sau:
- 4 × Cơm tấm sườn nướng: 220.000đ (55.000đ/phần)
- 4 × Trà đá: 20.000đ (5.000đ/phần)
- Tạm tính: 240.000đ
- Giảm GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Anh cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể trong Quận 1

Anh xác nhận đặt theo báo giá này (GIAM10, tổng 231.000đ) thì em lên đơn luôn.

**[2] Khách:** Dạ ok em, vậy anh đồng ý đặt theo GIAM10 nha. Tên người nhận là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 giúp anh.

**[2] Agent** _(4721 ms)_: Đơn của anh Phát đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10: -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, tiền mặt khi nhận hàng

Giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, dự kiến 30–45 phút. Anh giữ mã BNM-1001 và số điện thoại đã đặt nếu cần tra cứu hoặc huỷ đơn.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ và trà đá 5.000đ, tạm tính 240.000đ, GIAM10 giảm 24.000đ (10%, dưới mức tối đa 50.000đ), phí Quận 1 15.000đ, tổng 231.000đ đều khớp dữ liệu và trạng thái đơn BNM-1001 (total 231000, promo GIAM10). Thời gian giao 30–45 phút đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, hỏi đúng thông tin còn thiếu (tên, số điện thoại, địa chỉ) và không hỏi lại điều khách đã cung cấp. Phần tóm tắt sau khi đặt đơn có lặp lại bảng giá nhưng đây là xác nhận đơn hợp lý._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON, mã lỗi kỹ thuật hay itemId; chỉ dùng tên món tiếng Việt._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'Mỗi đơn cũng chỉ dùng được một mã' trước khi báo giá với GIAM10._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP chỉ áp dụng cho đơn từ 300.000đ, còn đơn này tạm tính 240.000đ nên chưa áp được._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng cuối 231.000đ với tạm tính 240.000đ, giảm -24.000đ và phí giao 15.000đ, khớp kết quả quoteOrder/placeOrder và trạng thái đơn._
