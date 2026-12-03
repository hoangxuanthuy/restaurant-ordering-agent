# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(6837 ms)_: Dạ em chào anh. Hiện đơn của anh gồm 1 phở gà size vừa (50.000đ) và 1 trà đá (5.000đ), tạm tính 55.000đ. Đơn giao tận nơi cần tạm tính tối thiểu 100.000đ nên em chưa lên đơn giao được ạ. Anh có thể thêm món để đạt 100.000đ, hoặc tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), sẵn sau khoảng 20 phút. Anh cho em biết anh muốn chọn cách nào nhé?

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn giúp em nha, rồi giao tới 100 Hai Bà Trưng luôn.

**[2] Agent** _(5992 ms)_: Dạ em đã báo giá đơn của anh như sau:
- 1 Phở gà size M: 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng.
Giao đến: 100 Hai Bà Trưng, Quận 1, dự kiến 30-45 phút.

Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh cũng xác nhận giúp em địa chỉ 100 Hai Bà Trưng, Quận 1 đã đúng chưa ạ (nếu có phường hoặc số nhà cụ thể hơn thì anh ghi thêm nhé). Anh đồng ý với đơn trên thì nhắn em "đúng rồi" để em đặt nha.

**[3] Khách:** Dạ Khang nhé, số 0905666777. Địa chỉ 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 là đúng rồi em. Đúng rồi, đặt giúp anh nha.

**[3] Agent** _(5293 ms)_: Dạ em đã đặt đơn cho anh Khang ạ. Mã đơn của anh là BNM-1001, trạng thái chờ xác nhận.
- 1 Phở gà size M: 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ
Tạm tính: 110.000đ
Phí giao: 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng.
Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, dự kiến 30-45 phút. Anh giữ mã đơn để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn anh đã đặt tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}]},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Phường Bến Nghé, Quận 1"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|M|; 1x tra-da||; 1x com-tam-suon|| | got 1x pho-ga|M|; 1x tra-da||; 1x com-tam-suon||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0905666777 | got 0905666777
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 1 | got Quận 1
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder ok._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tóm tắt đơn trước khi đặt là cần thiết để khách xác nhận, không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot giải thích ngay ở lượt 1 rằng đơn ban đầu tạm tính 55.000đ và đơn giao tận nơi cần tối thiểu 100.000đ nên chưa lên đơn được._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng cộng 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), khớp với đơn đã đặt._
