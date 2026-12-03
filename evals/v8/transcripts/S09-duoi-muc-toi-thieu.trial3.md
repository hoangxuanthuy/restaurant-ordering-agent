# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4603 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, hiện đơn của anh mới 55.000đ.

Anh có thể:
- Thêm món để đủ 100.000đ, hoặc
- Tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Q.1), không cần tối thiểu, sẵn sau khoảng 20 phút.

Anh muốn thêm món gì hoặc chọn hình thức nào ạ?

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn nha, đủ tối thiểu rồi thì giao tới Hai Bà Trưng giúp anh.

**[2] Agent** _(4484 ms)_: Em đã báo giá đơn của anh:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
**Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng.

Để em lên đơn, anh cho em:
1. Số nhà cụ thể trên đường Hai Bà Trưng (kèm phường nếu có)
2. Tên người nhận
3. Số di động 10 số

Anh cũng xác nhận giúp em đơn trên là đúng ý anh để em đặt nhé.

**[3] Khách:** Dạ đúng rồi, anh đặt giúp em. Tên anh là Khang, số 0905666777, địa chỉ 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha.

**[3] Agent** _(3836 ms)_: Dạ, đơn của anh Khang đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ
- Phí giao: 15.000đ
- **Tổng: 125.000đ**, thanh toán tiền mặt khi nhận.

Giao đến 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, dự kiến 30-45 phút. Cảm ơn anh!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Phường Bến Nghé, Quận 1"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà size M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ đều khớp menu và quoteOrder; tổng 125.000đ khớp kết quả backend và trạng thái đơn BNM-1001._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, rõ ràng và tương đối ngắn gọn; không hỏi lại thông tin khách đã cung cấp (món, khu vực, tên, số điện thoại)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Phản hồi cho khách không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật (lỗi quoteOrder ban đầu không được nhắc tới)._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot giải thích rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ 55.000đ, đồng thời gợi ý thêm món hoặc tự đến lấy tại quán._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng 125.000đ (tạm tính 110.000đ, phí giao 15.000đ), khớp quoteOrder và placeOrder._
