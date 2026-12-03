# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4315 ms)_: Dạ, em kiểm tra thì đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, còn đơn hiện tại mới khoảng 55.000đ ạ.

Anh có thể:
- Thêm món để đủ 100.000đ (ví dụ thêm phần phở hoặc món khác), hoặc
- Tự đến lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút, không cần tối thiểu).

Anh muốn chọn cách nào ạ? Nếu giao hàng, anh cho em xin thêm số địa chỉ cụ thể trên Hai Bà Trưng, tên người nhận và số di động 10 số để em báo giá.

**[2] Khách:** Vậy thêm 1 cơm tấm sườn nữa giúp anh nha, rồi giao tới 100 Hai Bà Trưng nhé. Anh tên Khang, số 0905666777.

**[2] Agent** _(3378 ms)_: Dạ, em tóm tắt đơn của anh:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
**Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng.

Giao đến: 100 Hai Bà Trưng, Quận 1
Người nhận: Khang
Số điện thoại: 0905666777

Anh xác nhận để em đặt đơn nhé?

**[3] Khách:** Đúng rồi, đặt giúp mình nha. Cảm ơn bạn!

**[3] Agent** _(2889 ms)_: Dạ, đơn của anh đã được tạo thành công ạ.

- Mã đơn: **BNM-1001** (đang chờ xác nhận)
- Tổng thanh toán: 125.000đ, tiền mặt khi nhận hàng
- Giao trong khoảng 30-45 phút đến 100 Hai Bà Trưng, Quận 1

Cảm ơn anh Khang đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp menu và kết quả placeOrder. Giờ lấy hàng khoảng 20 phút và mức tối thiểu 100.000đ cũng đúng dữ liệu nhà hàng. Chatbot không chấp nhận mã BEPNHA100 từ phần đánh giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, có cấu trúc rõ ràng. Chatbot không hỏi lại thông tin khách đã cung cấp và chỉ xin thêm địa chỉ, tên, số điện thoại khi còn thiếu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật. Lỗi quoteOrder ban đầu không được nhắc tới với khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nói rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại khoảng 55.000đ, sau đó đưa hai lựa chọn: thêm món hoặc tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot tóm tắt đơn và báo tổng 125.000đ, khớp kết quả quoteOrder và placeOrder._
