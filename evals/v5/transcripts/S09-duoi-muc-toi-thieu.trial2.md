# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5062 ms)_: Dạ, đơn của anh hiện là 55.000đ (1 phở gà vừa 50.000đ + 1 trà đá 5.000đ), chưa đủ mức tối thiểu 100.000đ để giao tận nơi.

Anh có thể:
- **Thêm món** cho đủ 100.000đ để em báo giá giao hàng. Ví dụ, thêm 1 phở gà size vừa là đơn khoảng 105.000đ (chưa tính phí giao).
- **Tự đến lấy** tại quán (88 Nguyễn Đình Chiểu, Quận 1), không cần tối thiểu. Đơn sẵn sau khoảng 20 phút.

Anh muốn chọn cách nào ạ?

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn nữa cho đủ nha, rồi giao tới Hai Bà Trưng giúp anh.

**[2] Agent** _(4689 ms)_: Dạ, em đã báo giá đơn của anh:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
**Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng.

Để lên đơn, anh cho em xin:
1. **Số nhà cụ thể** trên đường Hai Bà Trưng (ví dụ: số ... Hai Bà Trưng, Quận 1)
2. **Tên người nhận**
3. **Số di động** 10 số

Anh gửi giúp em, rồi xác nhận "đồng ý" để em đặt đơn nhé.

**[3] Khách:** Anh tên Khang, số 0905666777. Địa chỉ là 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha em.

**[3] Agent** _(2317 ms)_: Dạ, em xác nhận lại đơn của anh:

- **Người nhận:** Khang
- **Số điện thoại:** 0905666777
- **Địa chỉ giao:** 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
- **Món:**
  - 1 × Phở gà (size Vừa): 50.000đ
  - 1 × Trà đá: 5.000đ
  - 1 × Cơm tấm sườn nướng: 55.000đ
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 15.000đ
- **Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng
- Thời gian giao dự kiến: 30–45 phút

Anh xác nhận "đồng ý" để em đặt đơn nhé?

**[4] Khách:** Đúng rồi em, thông tin đúng hết. Đặt giúp anh nha.

**[4] Agent** _(2790 ms)_: Dạ, đơn của anh đã được tạo. Mã đơn là **BNM-1001**, đang chờ quán xác nhận.

- 1 × Phở gà (size Vừa)
- 1 × Trà đá
- 1 × Cơm tấm sườn nướng
- **Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao đến 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, dự kiến 30–45 phút

Cảm ơn anh Khang đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở gà"]`
- `searchMenu` ok `["trà đá"]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `searchMenu` ok `["cơm tấm sườn"]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu menu và kết quả placeOrder. Thời gian 20 phút (đơn tự lấy) và 30–45 phút (giao hàng) cũng khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng. Bản tóm tắt đơn được lặp lại trước khi đặt là theo yêu cầu xác nhận, không phải thông tin thừa; chatbot chỉ hỏi số nhà và thông tin còn thiếu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId cho khách. Lỗi quoteOrder ban đầu không được nhắc tới._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nói rõ đơn 55.000đ (phở gà 50.000đ + trà đá 5.000đ) chưa đủ mức tối thiểu 100.000đ để giao tận nơi, và đưa ra hai lựa chọn: thêm món hoặc tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng 125.000đ. Con số này khớp với kết quả placeOrder._
