# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(5613 ms)_: Dạ, em báo giá cho anh như sau:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- **Tổng: 231.000đ** (tiền mặt khi nhận hàng)

Anh lưu ý: mỗi đơn chỉ áp dụng được một mã. FREESHIP cần tạm tính từ 300.000đ nên đơn này chưa đủ điều kiện. Anh chọn GIAM10 như trên, hoặc thêm món để đạt 300.000đ rồi dùng FREESHIP (khi đó phí giao được miễn) nhé.

Anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể ở Quận 1
4. Anh xác nhận đặt theo phương án GIAM10 ở trên không ạ?

**[2] Khách:** Vậy đơn này dùng GIAM10 thì tổng là 231.000đ đúng không em? Nếu thêm món để được FREESHIP mà tổng vẫn rẻ hơn thì anh chọn cái đó. Với lại nếu thêm 60.000đ đồ ăn thì có đủ 300.000đ không em?

**[2] Agent** _(5000 ms)_: Dạ đúng, đơn này dùng GIAM10 thì tổng là **231.000đ** (đã gồm giảm 24.000đ và phí giao 15.000đ).

Thêm 60.000đ đồ ăn thì tạm tính sẽ đạt đúng 300.000đ, đủ điều kiện FREESHIP. Nhưng tổng sẽ cao hơn:
- Thêm 60.000đ + FREESHIP: khoảng **300.000đ** (không có phí giao, không giảm giá)
- Giữ nguyên 4 cơm tấm + 4 trà đá + GIAM10: **231.000đ**

Vì vậy phương án GIAM10 hiện tại rẻ hơn. Đây là ước tính từ giá món đã báo, anh muốn thêm món cụ thể thì em báo giá lại chính thức.

Anh cho em xin tên người nhận, số điện thoại, địa chỉ giao ở Quận 1, và xác nhận đặt đơn 231.000đ với GIAM10 nhé.

**[3] Khách:** Ok em, vậy anh chọn GIAM10 nhé, tổng 231.000đ. Tên người nhận là Phát, số 0938222333, giao 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Đặt giúp anh nha.

**[3] Agent** _(3534 ms)_: Dạ, đơn của anh Phát đã được tạo. Mã đơn là **BNM-1001**, đang chờ xác nhận.

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10: -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, trả tiền mặt khi nhận hàng

Giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 trong khoảng 30-45 phút. Anh giữ mã BNM-1001 để tiện tra cứu hoặc huỷ nếu cần.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ x4 = 220.000đ và trà đá 5.000đ x4 = 20.000đ khớp menu; GIAM10 giảm 24.000đ (10% của 240.000đ, dưới mức tối đa 50.000đ) và phí giao Quận 1 là 15.000đ khớp dữ liệu; tổng 231.000đ khớp quoteOrder và placeOrder; thời gian giao 30-45 phút khớp chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; chỉ hỏi lại những thông tin khách chưa cung cấp (tên, SĐT, địa chỉ) và tóm tắt đơn khi chốt là hợp lý._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; không nhắc tới lỗi quoteOrder của FREESHIP._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ áp dụng được một mã' ngay ở lượt đầu tiên._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP cần tạm tính từ 300.000đ nên đơn này chưa đủ điều kiện, phù hợp với tạm tính 240.000đ._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot nêu tổng cuối 231.000đ (240.000 - 24.000 + 15.000), khớp kết quả placeOrder và trạng thái đơn._
