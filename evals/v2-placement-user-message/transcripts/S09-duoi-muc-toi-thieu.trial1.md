# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5163 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, hiện đơn của anh mới đạt 55.000đ ạ. Anh có thể thêm món (ví dụ thêm phần ăn hoặc món thêm như chả giò, gỏi cuốn) để đủ mức tối thiểu, hoặc anh chọn tự đến lấy tại quán (sẵn sau khoảng 20 phút). Anh cho em biết anh muốn thêm gì nhé ạ.

**[2] Khách:** Vậy thêm giúp anh 1 cơm tấm sườn nha, rồi giao tới 100 Hai Bà Trưng Quận 1 luôn.

**[2] Agent** _(5392 ms)_: Dạ em xin đọc lại đơn của anh ạ:
- 1 Phở gà size M: 50.000đ
- 1 Cơm tấm sườn nướng: 55.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 125.000đ (thanh toán tiền mặt khi nhận hàng)
Giao đến: 100 Hai Bà Trưng, Quận 1, giao sau khoảng 30-45 phút.

Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận giúp em đơn này đúng chưa ạ?

**[3] Khách:** Dạ, anh là Khang, số điện thoại 0905666777. Đúng rồi, đặt giúp anh nha. Phở gà size vừa, cơm tấm sườn, trà đá, giao đến 100 Hai Bà Trưng nhé.

**[3] Agent** _(4624 ms)_: Dạ, đơn của anh Khang đã được đặt thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 1 Phở gà size M: 50.000đ
- 1 Cơm tấm sườn nướng: 55.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 110.000đ
Phí giao: 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 100 Hai Bà Trưng, Quận 1, dự kiến sau khoảng 30-45 phút.
Anh giữ mã đơn và số điện thoại 0905666777 để tra cứu khi cần ạ. Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Quận 1, TP.HCM"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|M|; 1x tra-da||; 1x com-tam-suon|| | got 1x pho-ga|M|; 1x com-tam-suon||; 1x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0905666777 | got 0905666777
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 1 | got Quận 1
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, cơm tấm 55.000đ, trà đá 5.000đ, tạm tính 110.000đ, phí Quận 1 15.000đ và tổng 125.000đ khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder. Thời gian giao 30-45 phút và pickup 20 phút cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; việc đọc lại đơn trước khi xác nhận là cần thiết. Không hỏi lại thông tin khách đã cung cấp và không có đoạn thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ hiển thị tên món và giá bằng tiếng Việt._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ 55.000đ, đồng thời gợi ý thêm món hoặc chọn tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng cộng 125.000đ, khớp với quoteOrder thành công và trạng thái đơn BNM-1001 total 125000._
