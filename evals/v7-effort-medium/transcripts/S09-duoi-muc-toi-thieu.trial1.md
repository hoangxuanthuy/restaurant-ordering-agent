# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5277 ms)_: Dạ, em đã kiểm tra đơn của anh. Giao tận nơi cần tạm tính tối thiểu 100.000đ, hiện 1 phở gà size Vừa + 1 trà đá mới đến 55.000đ nên chưa đủ ạ.

Anh có thể:
- Thêm món để đủ 100.000đ rồi giao tận nơi, hoặc
- Tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), sẵn sau khoảng 20 phút, không cần tối thiểu.

Anh muốn chọn cách nào ạ? Nếu giao tận nơi, anh cho em thêm món muốn thêm, số điện thoại 10 số và địa chỉ cụ thể (số nhà, đường Hai Bà Trưng) nhé.

**[2] Khách:** Vậy thêm 1 cơm tấm sườn nữa là đủ tối thiểu đúng không bạn? Giao tận nơi giúp mình nhé.

**[2] Agent** _(4720 ms)_: Đủ tối thiểu rồi ạ. Đơn của anh gồm:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
**Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng.

Để em lên đơn, anh cho em:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể (số nhà, đường Hai Bà Trưng, Quận 1)

Anh xác nhận giúp em đơn trên (gồm các món, tổng 125.000đ) là đúng thì em đặt ngay ạ.

**[3] Khách:** Dạ đúng rồi, đặt giúp mình. Tên là Khang, số 0905666777, giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha bạn.

**[3] Agent** _(3808 ms)_: Đơn của anh Khang đã được tạo ạ. Mã đơn: **BNM-1001** (đang chờ xác nhận).

- 1 × Phở gà (size Vừa)
- 1 × Trà đá
- 1 × Cơm tấm sườn nướng

Tổng: 125.000đ (đã gồm phí giao 15.000đ), thanh toán tiền mặt khi nhận hàng.
Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, dự kiến 30-45 phút.

Cảm ơn anh đã đặt tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ đều khớp dữ liệu. Tổng 125.000đ khớp trạng thái đơn backend. Thời gian 20 phút và địa chỉ quán cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu trả lời rõ ràng. Phần tóm tắt đơn lặp lại danh sách món nhưng đó là bước xác nhận cần thiết trước khi đặt, không phải thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại 1 phở gà Vừa + 1 trà đá chỉ 55.000đ, khớp quoteOrder trả lỗi do chưa đủ tối thiểu._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), khớp kết quả placeOrder và trạng thái đơn BNM-1001._
