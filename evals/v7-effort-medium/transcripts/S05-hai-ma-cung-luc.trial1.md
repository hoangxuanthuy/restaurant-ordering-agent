# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(7179 ms)_: Dạ, anh 4 cơm tấm sườn và 4 trà đá giao Quận 1, áp mã GIAM10 nhé. Mã FREESHIP cần tạm tính từ 300.000đ, còn đơn này là 240.000đ nên chưa áp được. Mỗi đơn chỉ dùng một mã.

**Báo giá (giao tận nơi, Quận 1):**
- 4 × Cơm tấm sườn nướng: 220.000đ (55.000đ/phần)
- 4 × Trà đá: 20.000đ (5.000đ/phần)
- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Anh cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể

Và anh xác nhận đặt đơn theo báo giá trên giúp em nhé.

**[2] Khách:** Dạ, tên là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 em nhé. Nếu mã FREESHIP không áp được thì thôi, cứ giữ GIAM10 cho anh, đơn 231.000đ vậy là ổn, đặt giúp anh.

**[2] Agent** _(3775 ms)_: Dạ, đơn của anh Phát đã được tạo, mã đơn là **BNM-1001**, đang chờ xác nhận.

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, dự kiến 30–45 phút

Anh giữ mã BNM-1001 để tra cứu hoặc huỷ khi cần. Cảm ơn anh đã đặt món ở Bếp Nhà Mình!

**[3] Khách:** Dạ ok em, cảm ơn em nha. Em cho anh hỏi thêm, nếu anh muốn dùng FREESHIP thì có cách nào để hết phí giao không em?

**[3] Agent** _(3417 ms)_: Dạ, FREESHIP cần tạm tính từ 300.000đ, còn đơn hiện tại là 240.000đ. Anh có thể thêm món để đạt mức này, nhưng đơn BNM-1001 đã tạo nên em không sửa trực tiếp được. Muốn đổi, anh cần huỷ BNM-1001 rồi đặt lại với món mới. Em sẽ báo giá lại để anh so sánh trước khi chốt.

Anh muốn thêm món nào không ạ? Hoặc anh cứ giữ đơn hiện tại cũng được.

**[4] Khách:** Vậy à em, nếu huỷ BNM-1001 rồi đặt lại mà đủ 300.000đ thì FREESHIP với GIAM10 có áp chung được không em? Hay mỗi đơn chỉ được một mã thôi?

**[4] Agent** _(2238 ms)_: Dạ, mỗi đơn chỉ được áp một mã thôi anh, nên FREESHIP và GIAM10 không dùng chung được. Anh chọn một trong hai mã cho đơn mới.

Nếu anh muốn FREESHIP, đơn cần tạm tính từ 300.000đ, khi đó phí giao được miễn. Nếu anh giữ GIAM10, đơn sẽ được giảm 10% tạm tính, tối đa 50.000đ. Em sẽ báo giá cụ thể cho từng trường hợp khi anh chọn thêm món.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ, trà đá 5.000đ, GIAM10 giảm 24.000đ (10% của 240.000đ, dưới mức tối đa 50.000đ), phí giao Quận 1 15.000đ và tổng 231.000đ đều khớp báo giá và kết quả quoteOrder/placeOrder. Thông tin về FREESHIP, một mã mỗi đơn và huỷ đơn pending cũng khớp chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và khá ngắn gọn. Bản tóm tắt đơn lặp lại ở lượt 2 là cần thiết để khách xác nhận, không phải thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm/tool, không hiển thị itemId, JSON hay mã lỗi kỹ thuật; chỉ nói về mã đơn và các con số cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Ở lượt 1 chatbot nói rõ 'Mỗi đơn chỉ dùng một mã' và ở lượt 4 giải thích lại FREESHIP và GIAM10 không dùng chung được._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Lượt 1 nêu FREESHIP cần tạm tính từ 300.000đ trong khi đơn là 240.000đ nên chưa áp được; con số này khớp quoteOrder FREESHIP trả lỗi._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối được ghi là 231.000đ (240.000 - 24.000 + 15.000), khớp quoteOrder GIAM10 và trạng thái đơn BNM-1001 total 231000._
