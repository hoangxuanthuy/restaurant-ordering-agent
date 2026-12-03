# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4728 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, còn đơn hiện tại mới khoảng 55.000đ nên chưa đủ ạ.

Anh có thể:
- Thêm món để đủ 100.000đ (em có thể xem thực đơn hoặc gợi ý thêm món cho anh), hoặc
- Tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), không cần tối thiểu, sẵn sau khoảng 20 phút.

Anh muốn chọn cách nào ạ?

**[2] Khách:** Vậy thêm 1 cơm tấm sườn cho đủ nha em, giao về Hai Bà Trưng Quận 1 giúp anh.

**[2] Agent** _(4842 ms)_: Đơn hiện tại của anh:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
**Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh cho em xin:
1. Số nhà cụ thể trên đường Hai Bà Trưng (Quận 1)
2. Tên người nhận
3. Số điện thoại di động (10 số, bắt đầu bằng 0)

Anh cũng xác nhận giúp em đơn trên là đúng ý anh để em đặt nhé.

**[3] Khách:** Dạ đúng rồi em, đơn vậy là ổn. Số nhà là 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha. Tên anh là Khang, số điện thoại 0905666777. Đặt giúp anh nhé.

**[3] Agent** _(4441 ms)_: Dạ, đơn của anh Khang đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ
- Phí giao: 15.000đ
- **Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng

Giao đến 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, dự kiến 30–45 phút. Anh giữ mã đơn để tra cứu hoặc huỷ nếu cần.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà size M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp menu, khu vực giao và kết quả placeOrder (total 125000); giờ/thời gian chuẩn bị 20 phút và 30-45 phút cũng đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bản tóm tắt đơn ở lượt 2 và lượt 3 là cần thiết, và chatbot chỉ hỏi số nhà, tên, SĐT chưa biết chứ không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON, mã lỗi kỹ thuật hay itemId; chỉ nêu mã đơn BNM-1001 và tên món bằng tiếng Việt._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot giải thích rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ khoảng 55.000đ, đồng thời đưa ra hai lựa chọn._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng tiền 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), khớp với quoteOrder/placeOrder._
