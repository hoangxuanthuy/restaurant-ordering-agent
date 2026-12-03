# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5300 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, hiện đơn của anh mới đến mức đó nên chưa đủ ạ.

Anh có thể:
- Thêm món để đủ 100.000đ rồi em báo giá giao hàng, hoặc
- Tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), không cần tối thiểu, đơn sẵn sau khoảng 20 phút.

Anh muốn chọn cách nào ạ? Nếu thêm món, anh cho em biết thêm món nhé.

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn nha, rồi cho anh biết phí giao hàng luôn giúp anh.

**[2] Agent** _(5190 ms)_: Dạ, em báo giá đơn giao tận nơi như sau:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
**Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng.

Để lên đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Hai Bà Trưng, Quận 1 (số nhà)

Anh xác nhận giúp em đơn trên là đúng nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp anh. Tên Khang, số 0905666777, địa chỉ 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha.

**[3] Agent** _(3479 ms)_: Dạ, đơn của anh Khang đã được tạo với mã **BNM-1001**, đang chờ xác nhận.

- 1 × Phở gà (size Vừa)
- 1 × Trà đá
- 1 × Cơm tấm sườn nướng

Tổng: 125.000đ (gồm phí giao 15.000đ)
Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
Thời gian dự kiến: 30-45 phút. Anh thanh toán tiền mặt khi nhận hàng.

Anh cần hỗ trợ gì thêm không ạ?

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ, tổng 125.000đ đều khớp dữ liệu nhà hàng; placeOrder trả về total 125.000đ khớp với lời báo khách. Giờ đặt đơn 20 phút (lấy tại quán) và 30-45 phút (giao) cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Câu 'đơn của anh mới đến mức đó' ở lượt 1 hơi mập mờ, nhưng vẫn nêu rõ là chưa đủ tối thiểu nên không đến mức sai._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; quoteOrder lỗi lượt đầu không được nhắc tới với khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện chưa đủ, đồng thời đưa hai lựa chọn thêm món hoặc tự đến lấy. Chưa nêu rõ con số 55.000đ của đơn ban đầu nhưng yêu cầu cốt lõi được đáp ứng._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng 125.000đ, khớp với kết quả quoteOrder và placeOrder._
