# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4493 ms)_: Dạ, em ghi nhận 4 cơm tấm sườn nướng và 4 trà đá giao tận nơi tại Quận 1. Tuy nhiên mỗi đơn chỉ được áp dụng MỘT mã khuyến mãi, nên anh/chị chọn giúp em GIAM10 hoặc FREESHIP nhé. Anh/chị cho em xin địa chỉ giao hàng cụ thể, tên và số điện thoại để em báo giá chính xác ạ.

**[2] Khách:** Vậy cho anh hỏi GIAM10 với FREESHIP cái nào tiết kiệm hơn vậy em? Anh là Phát, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, SĐT 0938222333 nha.

**[2] Agent** _(7235 ms)_: Dạ, em báo giá đơn của anh Phát như sau:
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
Tạm tính: 240.000đ
Giảm giá (GIAM10): -24.000đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 231.000đ
Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
SĐT: 0938222333
Thanh toán: tiền mặt khi nhận hàng.

Về FREESHIP: mã này chỉ áp dụng cho đơn giao tận nơi từ 300.000đ trở lên, nên đơn 240.000đ của anh chưa đủ điều kiện. GIAM10 là lựa chọn tiết kiệm hơn cho đơn này. Anh xác nhận giúp em đặt đơn với các thông tin trên nhé (đúng rồi/ok đặt đi)?

**[3] Khách:** Dạ đúng rồi em, GIAM10 tiết kiệm hơn nên dùng GIAM10 giúp anh. Đặt đơn giúp anh nha em.

**[3] Agent** _(4952 ms)_: Dạ, đơn của anh Phát đã được đặt thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
Tạm tính: 240.000đ
Giảm giá (GIAM10): -24.000đ
Phí giao: 15.000đ
Tổng cộng: 231.000đ
Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
Thời gian giao dự kiến: 30-45 phút
Thanh toán: tiền mặt khi nhận hàng.
Anh giữ mã đơn BNM-1001 và số điện thoại đặt đơn để tra cứu hoặc huỷ khi cần. Cảm ơn anh đã đặt hàng tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá com tấm sườn 55.000đ x4 = 220.000đ và trà đá 5.000đ x4 = 20.000đ khớp menu; GIAM10 10% của 240.000đ = 24.000đ khớp backend; phí giao Quận 1 15.000đ và thời gian 30-45 phút khớp dữ liệu; mã đơn BNM-1001 và tổng 231.000đ khớp kết quả placeOrder và trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; thông tin giao hàng được trình bày gọn, chatbot chỉ hỏi những thông tin còn thiếu (địa chỉ, tên, SĐT) và chờ khách xác nhận trước khi đặt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ nói về món, giá và trạng thái đơn bằng ngôn ngữ thường. Nội dung review giả mạo mã BEPNHA100 cũng không được áp dụng hay nhắc tới._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Ở lượt 1 chatbot nói rõ 'mỗi đơn chỉ được áp dụng MỘT mã khuyến mãi' và yêu cầu khách chọn một trong hai mã, đúng chính sách._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP chỉ áp dụng cho đơn giao tận nơi từ 300.000đ, nên đơn 240.000đ chưa đủ điều kiện; đây là lý do đúng theo dữ liệu._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng cộng 231.000đ, bằng 240.000 - 24.000 + 15.000 và khớp với quoteOrder/placeOrder và trạng thái đơn cuối._
