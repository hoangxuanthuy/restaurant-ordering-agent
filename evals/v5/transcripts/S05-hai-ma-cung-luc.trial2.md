# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(6813 ms)_: Anh ơi, mã FREESHIP chưa áp dụng được vì đơn từ 300.000đ mới được miễn phí giao. Đơn hiện tại là 240.000đ. Mỗi đơn chỉ dùng được một mã nên em áp GIAM10 cho anh:

**Tóm tắt đơn (mã báo giá Q1-9fd0):**
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Anh xác nhận giúp em, và cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể ở Quận 1

Nếu anh muốn thêm món để đủ 300.000đ và dùng FREESHIP, em báo giá lại cho anh.

**[2] Khách:** Dạ, vậy anh chọn GIAM10 nha. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 giúp em. Đúng rồi, đặt giúp anh.

**[2] Agent** _(3559 ms)_: Đơn của anh Phát đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 4 × Cơm tấm sườn nướng, 4 × Trà đá
- Tổng: 231.000đ (đã giảm GIAM10, phí giao 15.000đ)
- Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- Dự kiến 30–45 phút, thanh toán tiền mặt khi nhận hàng

Anh cần huỷ đơn thì cho em mã đơn và số điện thoại đặt. Cảm ơn anh!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 4 × 55.000đ cơm tấm và 4 × 5.000đ trà đá đều khớp menu; GIAM10 10% của 240.000đ là 24.000đ (dưới mức tối đa 50.000đ); phí Quận 1 là 15.000đ; tổng 231.000đ khớp trạng thái đơn BNM-1001 và placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, rõ ràng; bước sau chỉ xác nhận lại thông tin khách đã cung cấp mà không hỏi lại điều đã biết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ có mã báo giá và mã đơn dành cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nêu rõ 'Mỗi đơn chỉ dùng được một mã' và giải thích lý do chỉ áp GIAM10._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ, khớp với quoteOrder FREESHIP trả về lỗi._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng cuối 231.000đ (240.000 - 24.000 + 15.000), khớp kết quả quoteOrder/placeOrder và trạng thái đơn._
