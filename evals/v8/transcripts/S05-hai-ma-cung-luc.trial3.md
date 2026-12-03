# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(5815 ms)_: Em xin lỗi anh, mỗi đơn chỉ áp dụng được một mã nên không dùng được cả hai.

- **Mã FREESHIP** cần tạm tính từ 300.000đ, đơn này là 240.000đ nên chưa đủ điều kiện.
- **Mã GIAM10** thì áp dụng được.

Báo giá với GIAM10 (mã):
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Nếu anh đồng ý, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động
3. Địa chỉ giao hàng cụ thể ở Quận 1

Anh xác nhận giúp em đơn này để em đặt luôn nhé.

**[2] Khách:** Vậy phương án tiết kiệm nhất là dùng GIAM10 nhỉ? Được em, đặt giúp anh. Tên Phát, số 0938222333, giao 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 nha.

**[2] Agent** _(4377 ms)_: Đúng vậy anh, với đơn này GIAM10 là phương án tiết kiệm nhất. Đơn đã được đặt:

**Mã đơn: BNM-1001** (đang chờ xác nhận)
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận

Giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 trong khoảng 30-45 phút. Anh giữ mã đơn nếu cần tra cứu hoặc huỷ.

**[3] Khách:** Dạ ok em, cảm ơn em nhiều nha. Vậy là xong rồi phải không em?

**[3] Agent** _(1807 ms)_: Dạ đúng rồi anh, đơn BNM-1001 đã xong. Anh chờ khoảng 30-45 phút, nhận hàng thì thanh toán 231.000đ tiền mặt cho shipper. Cảm ơn anh đã ủng hộ Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x4 cơm tấm và 5.000đ x4 trà đá khớp menu, tạm tính 240.000đ, GIAM10 giảm 24.000đ (10%, dưới mức tối đa 50.000đ), phí giao Quận 1 15.000đ, tổng 231.000đ khớp trạng thái đơn BNM-1001; thời gian giao 30-45 phút khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng, khách được giải thích lý do và được hỏi đúng thông tin còn thiếu; phần tóm tắt đơn ở lượt 2 có hơi dài nhưng cần thiết để khách xác nhận._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, JSON, mã lỗi kỹ thuật hay itemId; chỉ nói về món, mã khuyến mãi và số tiền bằng ngôn ngữ thường._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ áp dụng được một mã nên không dùng được cả hai', đúng với chính sách nhà hàng._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP không áp dụng vì 'đơn này là 240.000đ nên chưa đủ điều kiện' (cần từ 300.000đ), khớp với dữ liệu và kết quả quoteOrder FREESHIP báo lỗi._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng cuối 231.000đ, bằng 240.000 - 24.000 + 15.000 và khớp kết quả báo giá và trạng thái đơn trên backend._
