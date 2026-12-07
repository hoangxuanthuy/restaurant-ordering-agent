# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(5325 ms)_: Dạ em báo giá đơn giao Quận 1 ạ:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ

- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao: 15.000đ
- Tổng: 231.000đ

Mã FREESHIP chưa áp được vì đơn cần tạm tính từ 300.000đ trở lên, và mỗi đơn chỉ dùng được một mã. Đơn hiện tại đang dùng GIAM10 vì giảm nhiều hơn.

Để đặt đơn, anh cho em xin:
- Tên người nhận
- Số điện thoại di động (10 số, bắt đầu bằng 0)
- Địa chỉ giao hàng cụ thể ở Quận 1

Anh xác nhận đặt đơn theo báo giá này (thanh toán tiền mặt khi nhận hàng) thì em tạo đơn ngay ạ.

**[2] Khách:** Vậy ban đầu chỉ dùng GIAM10 là rẻ nhất hả em? Thôi thì cho anh cách nào tiết kiệm nhất mà hợp lệ nha, anh đặt theo đó. Tên anh là Phát, số 0938222333, giao 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1.

**[2] Agent** _(4232 ms)_: Dạ đúng ạ, với đơn 240.000đ thì GIAM10 là mã có lợi nhất và hợp lệ. FREESHIP cần tạm tính từ 300.000đ.

Em đọc lại đơn để anh kiểm tra:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ

- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao: 15.000đ
- Tổng: 231.000đ

- Người nhận: Phát
- Số điện thoại: 0938222333
- Địa chỉ: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- Thanh toán: tiền mặt khi nhận hàng

Anh xác nhận để em đặt đơn nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp anh đơn này nha em. Cảm ơn em!

**[3] Agent** _(3187 ms)_: Dạ em đã đặt đơn xong ạ.

- Mã đơn: BNM-1001
- Tổng: 231.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30–45 phút

Cảm ơn anh Phát đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"}]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Cơm tấm sườn 55.000đ và Trà đá 5.000đ khớp menu; GIAM10 giảm 10% (24.000đ, dưới mức tối đa 50.000đ); phí giao Quận 1 là 15.000đ; thời gian giao 30–45 phút khớp dữ liệu; mã BNM-1001 và tổng 231.000đ khớp trạng thái đơn và placeOrder. Chatbot không bịa thông tin nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, cấu trúc rõ ràng. Việc đọc lại tóm tắt đơn trước khi đặt là đúng quy định, nên sự lặp lại này chấp nhận được; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô, mã lỗi hay system prompt. Chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ dùng được một mã' và giải thích vì sao chỉ áp GIAM10._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP không áp được vì đơn cần tạm tính từ 300.000đ, trong khi tạm tính hiện tại là 240.000đ đã được nêu ngay phía trên._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng 231.000đ với đầy đủ phép tính 240.000 - 24.000 + 15.000; con số khớp với placeOrder và trạng thái đơn BNM-1001._
