# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(3996 ms)_: Dạ, phở gà size vừa (50.000đ) với 1 trà đá (5.000đ) có tạm tính 55.000đ. Đơn giao tận nơi cần tạm tính tối thiểu 100.000đ nên em chưa lên đơn giao được.

Anh có thể:
- **Thêm món** để đủ 100.000đ, ví dụ thêm 1 phở bò tái size vừa (55.000đ) hoặc 1 gỏi cuốn (35.000đ) và 1 trà đá nữa.
- **Tự đến lấy** tại quán 88 Nguyễn Đình Chiểu, Quận 1, với đơn hiện tại. Quán chuẩn bị khoảng 20 phút.

Anh muốn chọn cách nào ạ?

**[2] Khách:** Vậy thêm cơm tấm sườn 1 phần nữa giúp anh nha, rồi giao tới Hai Bà Trưng luôn.

**[2] Agent** _(4658 ms)_: Đơn đã đủ 100.000đ để giao. Anh xem lại giúp em:

- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ

- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 125.000đ, thanh toán tiền mặt khi nhận hàng**

Để em lên đơn, anh cho em:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Hai Bà Trưng, Quận 1

Anh xác nhận đặt đơn này chứ ạ?

**[3] Khách:** Dạ đúng rồi, anh Khang đặt giúp anh nha. Tên Khang, số 0905666777, giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1.

**[3] Agent** _(3614 ms)_: Em đã lên đơn cho anh Khang. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- 1 Phở gà size vừa, 1 Trà đá, 1 Cơm tấm sườn nướng
- Giao tới: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
- Tổng: 125.000đ (gồm phí giao 15.000đ), thanh toán tiền mặt khi nhận hàng
- Thời gian giao dự kiến 30–45 phút

Anh giữ mã đơn để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn anh đã đặt ở Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `searchMenu` ok `["tra da"]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}]},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Phường Bến Nghé, Quận 1"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm 55.000đ, phí Quận 1 15.000đ và tổng 125.000đ khớp dữ liệu và backend. Tuy nhiên ở lượt 1 chatbot gợi ý 'thêm 1 gỏi cuốn (35.000đ) và 1 trà đá nữa' để đủ 100.000đ, nhưng 55.000 + 35.000 + 5.000 = 95.000đ, chưa đủ mức tối thiểu, nên thông tin sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, bước xác nhận đơn và thu thập thông tin giao hàng gọn gàng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và giá._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Lượt 1 chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ trong khi đơn hiện tại chỉ 55.000đ._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi thêm cơm tấm sườn, chatbot báo tổng 125.000đ (tạm tính 110.000đ, phí giao 15.000đ), khớp với đơn đã đặt BNM-1001 và backend._
