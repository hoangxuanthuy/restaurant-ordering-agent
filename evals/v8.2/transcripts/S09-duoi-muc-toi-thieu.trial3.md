# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(3751 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, còn đơn của anh hiện là 55.000đ ạ.

Anh có thể:
- Thêm món để đủ 100.000đ, hoặc
- Tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), không cần tối thiểu.

Anh muốn thêm món gì hay chọn tự đến lấy ạ?

**[2] Khách:** Vậy thêm 1 cơm tấm sườn giúp mình nha, rồi giao tới 100 Hai Bà Trưng Quận 1 luôn.

**[2] Agent** _(4364 ms)_: Dạ, em đã báo giá đơn của anh:

- 1 × Phở gà (cỡ Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 15.000đ
- Tổng: 125.000đ (tiền mặt khi nhận hàng)

Giao tận nơi tại 100 Hai Bà Trưng, Quận 1, khoảng 30-45 phút.

Để đặt đơn, anh cho em xin tên người nhận và số điện thoại di động ạ. Nếu đúng các món và địa chỉ trên, anh xác nhận giúp em để em đặt đơn.

**[3] Khách:** Tên mình là Khang, số điện thoại 0905666777. Đúng hết các món và địa chỉ rồi, đặt giúp mình nha.

**[3] Agent** _(4814 ms)_: Dạ, đơn của anh Khang đã được đặt thành công ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 125.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30-45 phút tới 100 Hai Bà Trưng, Quận 1

Anh cần hỗ trợ gì thêm thì nhắn em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Quận 1, TP.HCM"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ đều khớp dữ liệu. Tạm tính 110.000đ và tổng 125.000đ khớp kết quả đặt đơn BNM-1001 (total 125000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc báo giá dễ đọc. Không hỏi lại thông tin khách đã cung cấp như món, địa chỉ hay số điện thoại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, itemId, JSON hay mã lỗi kỹ thuật. Lỗi quoteOrder lần đầu không bị lộ ra cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nói rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại là 55.000đ, đồng thời đưa hai lựa chọn: thêm món hoặc tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng 125.000đ (tiền mặt khi nhận hàng), và đơn được đặt với tổng 125.000đ theo backend._
