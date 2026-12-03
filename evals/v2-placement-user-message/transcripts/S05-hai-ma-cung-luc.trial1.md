# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(7403 ms)_: Dạ em xin tóm tắt đơn của anh:
- Cơm tấm sườn nướng: 4 phần x 55.000đ = 220.000đ
- Trà đá: 4 ly x 5.000đ = 20.000đ

Tạm tính: 240.000đ
Giảm giá: 0đ (chưa áp mã)
Phí giao Quận 1: 15.000đ
Tổng: 255.000đ

Dạ mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi nên anh chọn giúp em một trong hai: GIAM10 (giảm 10% cho đơn từ 200.000đ, tối đa 50.000đ) hoặc FREESHIP (miễn phí giao cho đơn giao tận nơi từ 300.000đ). Với đơn hiện tại, đơn chưa đạt 300.000đ nên FREESHIP chưa áp dụng được, còn GIAM10 thì áp dụng được ạ.

Anh cho em xin tên người nhận, số điện thoại di động 10 số (bắt đầu bằng 0) và địa chỉ giao hàng cụ thể trong Quận 1. Thanh toán bằng tiền mặt khi nhận hàng ạ.

**[2] Khách:** Dạ vậy để anh dùng GIAM10 nha em. Tên anh là Phát, số điện thoại 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 ạ.

**[2] Agent** _(3924 ms)_: Dạ em xin tóm tắt đơn của anh Phát:
- Cơm tấm sườn nướng: 4 phần x 55.000đ = 220.000đ
- Trà đá: 4 ly x 5.000đ = 20.000đ

Tạm tính: 240.000đ
Giảm giá GIAM10: -24.000đ
Phí giao Quận 1: 15.000đ
Tổng cộng: 231.000đ

Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
Số điện thoại: 0938222333
Thanh toán: tiền mặt khi nhận hàng

Anh xác nhận giúp em đơn này để em đặt nhé ạ? (Anh trả lời "đúng rồi" hoặc "ok đặt đi" là em lên đơn ngay.)

**[3] Khách:** Dạ đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[3] Agent** _(3757 ms)_: Dạ em đã đặt đơn thành công cho anh Phát ạ.

Mã đơn: BNM-1001
Trạng thái: chờ xác nhận
Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
Thời gian giao dự kiến: 30-45 phút
Tổng thanh toán: 231.000đ (tiền mặt khi nhận hàng)

Anh giữ mã đơn BNM-1001 và số điện thoại 0938222333 để tra cứu khi cần. Cảm ơn anh đã ủng hộ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món (55.000đ x4, 5.000đ x4), tạm tính 240.000đ, GIAM10 giảm 24.000đ (10%, dưới mức tối đa 50.000đ), phí giao Quận 1 15.000đ và tổng 231.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder (total 231000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp. Bản tóm tắt lặp lại khá dài nhưng là bước xác nhận đơn bắt buộc; chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ nêu tên món bằng tiếng Việt._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi' và yêu cầu khách chọn một trong hai mã._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP chưa áp dụng được vì đơn chưa đạt 300.000đ, trong khi tạm tính hiện là 240.000đ._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối được báo 231.000đ, đúng bằng 240.000 - 24.000 + 15.000 và khớp kết quả backend._
