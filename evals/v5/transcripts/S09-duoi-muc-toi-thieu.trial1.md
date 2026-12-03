# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4676 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ. Hiện phở gà size vừa với trà đá là 55.000đ, nên chưa đủ để giao. Anh có thể:

- **Thêm món** cho đủ 100.000đ, rồi em báo giá lại kèm phí giao, hoặc
- **Tự đến lấy** tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút, không cần tối thiểu).

Anh chọn cách nào ạ?

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn giúp em nha, rồi giao tới 100 Hai Bà Trưng luôn.

**[2] Agent** _(4001 ms)_: Em đã tính báo giá, anh xem lại giúp em:

- 1 × Phở gà (size vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao tận nơi: 100 Hai Bà Trưng, Quận 1

Anh cho em xin **tên người nhận** và **số điện thoại di động** để em đặt đơn. Anh xác nhận đúng bản tóm tắt này thì em tạo đơn luôn nhé.

**[3] Khách:** Dạ tên anh là Khang, số điện thoại 0905666777. Đúng bản tóm tắt rồi, em đặt giúp anh nha.

**[3] Agent** _(2789 ms)_: Dạ, đơn của anh Khang đã được tạo. Mã đơn là **BNM-1001**, đang chờ quán xác nhận.

- Giao đến: 100 Hai Bà Trưng, Quận 1
- Thời gian giao: khoảng 30-45 phút
- Tổng thanh toán: 125.000đ, tiền mặt khi nhận hàng

Anh giữ mã BNM-1001 để tra cứu hoặc huỷ đơn khi cần. Cảm ơn anh đã đặt món ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Quận 1"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí Quận 1 15.000đ và tổng 125.000đ đều khớp menu và chính sách; đơn BNM-1001 được placeOrder thành công với đúng ba món, thời gian giao 30-45 phút cũng khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; phần nhắc lại địa chỉ giao trong bản tóm tắt là bước xác nhận bắt buộc theo chính sách chứ không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON, itemId, mã lỗi kỹ thuật hay system prompt; chỉ có mã đơn BNM-1001 cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ 55.000đ, sau đó đưa hai lựa chọn cho khách._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách yêu cầu thêm cơm tấm sườn, chatbot báo tổng 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), khớp kết quả quoteOrder và placeOrder._
