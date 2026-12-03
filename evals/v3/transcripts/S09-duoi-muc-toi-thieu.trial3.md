# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5164 ms)_: Dạ, phở gà size vừa (50.000đ) với trà đá (5.000đ) có tạm tính 55.000đ. Đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, nên đơn này chưa đủ để giao ạ.

Anh có thể chọn một trong hai cách:

- **Thêm món để đủ 100.000đ**, ví dụ thêm 1 Bún thịt nướng (50.000đ) hoặc 1 Mì Quảng tôm thịt (60.000đ). Khu vực Quận 1 có phí giao 15.000đ.
- **Tự đến lấy tại quán** (88 Nguyễn Đình Chiểu, Quận 1), không cần đủ tối thiểu. Quán chuẩn bị đơn trong khoảng 20 phút.

Anh muốn chọn cách nào ạ?

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn giúp anh nha, rồi giao tới 100 Hai Bà Trưng luôn.

**[2] Agent** _(5470 ms)_: Dạ, em đã tính lại đơn giao tận nơi như sau:

- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
**Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng.

Giao đến: 100 Hai Bà Trưng, Quận 1. Thời gian giao dự kiến 30-45 phút.

Để em lên đơn, anh cho em xin tên người nhận và số điện thoại di động ạ. Nếu anh có thêm ghi chú gì (ví dụ đường vào hẻm, số tầng) thì anh cứ nói để em ghi lại. Anh xác nhận đơn này giúp em nhé?

**[3] Khách:** Dạ, tên anh là Khang, số điện thoại 0905666777. Đơn vậy là đúng rồi, đặt giúp anh nha.

**[3] Agent** _(3432 ms)_: Dạ, em đã đặt đơn cho anh Khang. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- 1 Phở gà size vừa
- 1 Trà đá
- 1 Cơm tấm sườn nướng

Tổng cộng 125.000đ (gồm phí giao 15.000đ), trả tiền mặt khi nhận hàng.
Giao đến: 100 Hai Bà Trưng, Quận 1. Dự kiến 30-45 phút sau khi quán xác nhận.

Anh giữ mã đơn để tiện tra cứu sau này. Cảm ơn anh đã đặt món ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `searchMenu` ok `["tra da"]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}]},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Quận 1"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; thông tin thời gian giao 30-45 phút và chuẩn bị 20 phút cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, bố cục rõ ràng; lượt 1 hơi dài nhưng không hỏi lại điều khách đã nói, và thông tin được trình bày gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật cho khách; chỉ dùng tên món và mô tả tiếng Việt._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nói rõ tạm tính 55.000đ chưa đạt mức tối thiểu 100.000đ của đơn giao tận nơi và đưa hai phương án xử lý._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, tổng 125.000đ, khớp với backend placeOrder có total 125.000đ._
