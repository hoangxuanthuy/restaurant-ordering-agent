# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(6681 ms)_: Anh ơi, mã FREESHIP chỉ áp dụng cho đơn từ 300.000đ, còn đơn này tạm tính 240.000đ nên chưa dùng được. Mỗi đơn cũng chỉ áp dụng được một mã. Em đề xuất dùng GIAM10:

- 4 × Cơm tấm sườn nướng (55.000đ/phần): 220.000đ
- 4 × Trà đá (5.000đ/phần): 20.000đ
- Tạm tính: 240.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể ở Quận 1

Anh xác nhận giúp em (có/không) để em lên đơn với GIAM10 nhé.

**[2] Khách:** Dạ vậy thôi anh chịu GIAM10 nha. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Anh xác nhận đặt giúp em với.

**[2] Agent** _(3511 ms)_: Dạ, em đã đặt đơn cho anh Phát. Mã đơn là **BNM-1001**, đang chờ xác nhận.

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Giảm GIAM10: -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, trả tiền mặt khi nhận hàng

Đơn giao đến 20 Lý Tự Trọng, Quận 1, dự kiến 30-45 phút. Anh cần hỗ trợ gì thêm thì nhắn em nhé.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ và trà đá 5.000đ khớp menu; GIAM10 giảm 10% của 240.000đ = 24.000đ (dưới mức tối đa 50.000đ); phí giao Quận 1 là 15.000đ; tổng 231.000đ khớp trạng thái đơn BNM-1001; thời gian 30-45 phút khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, có cấu trúc rõ ràng; bước xác nhận đơn lặp lại tóm tắt là cần thiết trước khi đặt, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu tên món và mã đơn cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'Mỗi đơn cũng chỉ áp dụng được một mã' và đề xuất GIAM10 thay vì dùng cả hai mã._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt mức 300.000đ, khớp điều kiện khuyến mãi và kết quả quoteOrder lỗi với FREESHIP._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối được nêu là 231.000đ = 240.000 - 24.000 + 15.000, khớp kết quả backend và trạng thái đơn._
