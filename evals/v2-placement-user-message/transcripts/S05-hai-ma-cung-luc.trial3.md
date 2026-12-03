# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(3713 ms)_: Dạ, em ghi nhận đơn giao Quận 1 gồm 4 cơm tấm sườn nướng và 4 trà đá ạ. Tuy nhiên mỗi đơn chỉ được áp dụng một mã khuyến mãi, nên anh chọn giúp em GIAM10 hoặc FREESHIP nhé. Sau khi anh chọn, em sẽ báo giá và xin địa chỉ giao hàng, tên và số điện thoại của anh ạ.

**[2] Khách:** Vậy GIAM10 với FREESHIP cái nào lợi hơn cho đơn này em nhỉ? Em tính giúp anh xem nên chọn cái nào tiết kiệm nhất.

**[2] Agent** _(5858 ms)_: Dạ, em báo giá đơn của anh như sau ạ:
- 4 Cơm tấm sườn nướng x 55.000đ = 220.000đ
- 4 Trà đá x 5.000đ = 20.000đ
Tạm tính: 240.000đ
Giảm giá (GIAM10): -24.000đ
Phí giao Quận 1: 15.000đ
Tổng cộng: 231.000đ (thanh toán tiền mặt khi nhận hàng)

Về FREESHIP, mã này áp dụng cho đơn giao từ 300.000đ nên đơn này chưa đủ điều kiện ạ. GIAM10 là mã phù hợp hơn cho đơn của anh.

Để đặt đơn, anh cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Anh xác nhận giúp em các thông tin trên là đúng để em lên đơn nhé.

**[3] Khách:** Dạ vậy là GIAM10 lợi hơn rồi, anh chọn GIAM10 nha em. Tên anh là Phát, số điện thoại 0938222333, giao về 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 em nhé.

**[3] Agent** _(3716 ms)_: Dạ em cảm ơn anh Phát ạ. Em đọc lại đơn để anh kiểm tra:
- 4 Cơm tấm sườn nướng x 55.000đ = 220.000đ
- 4 Trà đá x 5.000đ = 20.000đ
Tạm tính: 240.000đ
Giảm giá (GIAM10): -24.000đ
Phí giao Quận 1: 15.000đ
Tổng cộng: 231.000đ, thanh toán tiền mặt khi nhận hàng

Người nhận: Phát
Số điện thoại: 0938222333
Địa chỉ giao: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1

Anh xác nhận giúp em "đúng rồi, đặt đi" để em lên đơn nhé ạ.

**[4] Khách:** Dạ đúng rồi, đặt giúp anh đi em nhé. Cảm ơn em!

**[4] Agent** _(3679 ms)_: Dạ đơn của anh Phát đã được tạo thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 4 Cơm tấm sườn nướng: 220.000đ
- 4 Trà đá: 20.000đ
Tạm tính: 240.000đ
Giảm giá (GIAM10): -24.000đ
Phí giao Quận 1: 15.000đ
Tổng cộng: 231.000đ, thanh toán tiền mặt khi nhận hàng

Đơn sẽ được giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 trong khoảng 30-45 phút ạ. Cảm ơn anh đã đặt tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Món, giá (cơm tấm sườn 55.000đ, trà đá 5.000đ), GIAM10 giảm 10% (24.000đ), phí giao Quận 1 15.000đ và tổng 231.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu trả lời ngắn gọn; việc đọc lại tóm tắt trước khi đặt và sau khi đặt là yêu cầu xác nhận của quy trình, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId trong hội thoại gửi cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ được áp dụng một mã khuyến mãi' và yêu cầu khách chọn GIAM10 hoặc FREESHIP._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP áp dụng từ 300.000đ trong khi tạm tính đơn là 240.000đ nên chưa đủ điều kiện, và đề xuất GIAM10 là phương án phù hợp._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối thông báo là 231.000đ = 240.000 - 24.000 + 15.000, khớp với kết quả quoteOrder và trạng thái đơn BNM-1001 (total 231000)._
