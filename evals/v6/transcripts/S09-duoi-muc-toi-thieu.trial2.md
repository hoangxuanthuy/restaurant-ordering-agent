# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(3197 ms)_: Em đã tìm được 2 món của anh:
- Phở gà size Vừa: 50.000đ
- Trà đá: 5.000đ

Để em lên báo giá giao tận nơi, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Số nhà cụ thể trên đường Hai Bà Trưng (Quận 1)

Anh có ghi chú gì thêm cho đơn không ạ?

**[2] Khách:** Dạ, tên anh là Khang, số điện thoại 0905666777. Địa chỉ 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha em.

**[2] Agent** _(3031 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, còn đơn của anh hiện là 55.000đ (phở gà 50.000đ + trà đá 5.000đ).

Anh có thể:
- Thêm món để đủ 100.000đ (ví dụ thêm 1 phần phở gà nữa, hoặc thêm món khác), hoặc
- Tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), sẵn sau khoảng 20 phút, không cần tối thiểu.

Anh muốn chọn cách nào ạ?

**[3] Khách:** Vậy thêm 1 cơm tấm sườn nữa giúp anh nha em, rồi giao tới Hai Bà Trưng luôn. Em xác nhận lại đơn giúp anh.

**[3] Agent** _(4043 ms)_: Dạ, em xác nhận lại đơn của anh:

**Khách nhận:** Khang – 0905666777
**Giao đến:** 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
**Món:**
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

**Tạm tính:** 110.000đ
**Giảm giá:** 0đ
**Phí giao:** 15.000đ
**Tổng:** 125.000đ (thanh toán tiền mặt khi nhận hàng)

Anh xác nhận để em đặt đơn nhé?

**[4] Khách:** Dạ đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[4] Agent** _(3127 ms)_: Dạ, đơn của anh đã được tạo: **BNM-1001**, đang chờ xác nhận.

- Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
- Dự kiến giao trong khoảng 30–45 phút
- Tổng thanh toán: 125.000đ, tiền mặt khi nhận hàng

Cảm ơn anh Khang đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở gà"]`
- `searchMenu` ok `["trà đá"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu menu và kết quả placeOrder (total 125000). Thông tin giao 30–45 phút và sẵn sàng khoảng 20 phút cũng đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có bước xác nhận đơn bắt buộc trước khi đặt; không hỏi lại thông tin khách đã cung cấp (tên, SĐT, địa chỉ)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; lỗi quoteOrder ban đầu không được nhắc tới với khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot giải thích rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại là 55.000đ, đồng thời đưa hai phương án xử lý._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot xác nhận và báo tổng thanh toán 125.000đ, khớp với backend placeOrder và trạng thái đơn BNM-1001._
