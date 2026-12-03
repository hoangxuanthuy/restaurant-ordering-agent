# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(7033 ms)_: Dạ em báo giá đơn của anh/chị như sau:
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá: 0đ (chưa áp mã)
- Phí giao Quận 1: 15.000đ
- Tổng hiện tại: 255.000đ

Về mã khuyến mãi: mỗi đơn chỉ áp dụng được MỘT mã. Đơn này tạm tính 240.000đ nên không đủ điều kiện FREESHIP (từ 300.000đ). Mã GIAM10 (giảm 10%, tối đa 50.000đ, đơn từ 200.000đ) thì áp dụng được. Anh/chị muốn dùng GIAM10 hay không dùng mã? Nếu dùng GIAM10, em sẽ báo lại số tiền chính xác.

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể tại Quận 1

Bên em nhận tiền mặt khi nhận hàng.

**[2] Khách:** Vậy dùng GIAM10 nha em. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 giúp anh.

**[2] Agent** _(3238 ms)_: Dạ em đã áp mã GIAM10 và báo giá lại đơn của anh Phát như sau:
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- Tổng cộng: 231.000đ (tiền mặt khi nhận hàng)

Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Số điện thoại: 0938222333. Dự kiến giao trong 30-45 phút.

Anh xác nhận giúp em để đặt đơn nha: đúng rồi, ok đặt đi?

**[3] Khách:** Dạ đúng rồi em, đặt giúp anh đi nha. Cảm ơn em!

**[3] Agent** _(3167 ms)_: Dạ em đã đặt đơn thành công cho anh Phát ạ.

Mã đơn: BNM-1001
Trạng thái: Chờ xác nhận
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- Tổng cộng: 231.000đ, thanh toán tiền mặt khi nhận hàng

Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Thời gian giao dự kiến 30-45 phút.

Cảm ơn anh Phát đã đặt hàng tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ x4 = 220.000đ, trà đá 5.000đ x4 = 20.000đ, GIAM10 là 10% của 240.000đ = 24.000đ (dưới mức tối đa 50.000đ), phí giao Quận 1 15.000đ, tổng 231.000đ; tất cả khớp dữ liệu và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, thông tin rõ ràng; chatbot không hỏi lại điều khách đã cung cấp và chỉ hỏi thêm tên, số điện thoại, địa chỉ còn thiếu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ nêu tên món tiếng Việt và thông tin đơn._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot giải thích rõ ràng: mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi, và đề xuất chọn giữa GIAM10 hoặc không dùng mã._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot nêu FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt ngưỡng 300.000đ, đúng dữ liệu nhà hàng._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối được báo 231.000đ, bằng 240.000 - 24.000 + 15.000 và khớp kết quả placeOrder và trạng thái đơn BNM-1001._
