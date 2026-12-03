# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5549 ms)_: Dạ, em đã kiểm tra đơn của anh:

- Phở gà size vừa: 50.000đ
- Trà đá: 5.000đ
- Tạm tính: 55.000đ

Đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, nên đơn này chưa đủ để giao. Anh có thể chọn một trong hai cách:

1. **Thêm món** để tạm tính đạt từ 100.000đ trở lên (ví dụ thêm phần phở gà hoặc phở bò, hoặc gỏi cuốn, cơm thêm...). Phí giao Quận 1 là 15.000đ.
2. **Tự đến lấy** tại quán (88 Nguyễn Đình Chiểu, Quận 1) với đơn hiện tại, không cần thêm món.

Anh muốn chọn cách nào ạ?

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn giúp em nha, rồi giao tới 100 Hai Bà Trưng luôn.

**[2] Agent** _(4742 ms)_: Dạ, đơn của anh sau khi thêm cơm tấm sườn:

- Phở gà size vừa: 50.000đ
- Trà đá: 5.000đ
- Cơm tấm sườn nướng: 55.000đ
- **Tạm tính: 110.000đ** (đã đạt mức tối thiểu 100.000đ)
- Giảm giá: 0đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 125.000đ**
- Hình thức: giao tận nơi, địa chỉ 100 Hai Bà Trưng, Quận 1
- Thanh toán: tiền mặt khi nhận hàng

Để lên đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Anh xác nhận giúp em đơn trên là đúng nhé?

**[3] Khách:** Dạ đúng rồi, tên Khang, số 0905666777 nha. Bạn đặt giúp mình luôn nhé.

**[3] Agent** _(3134 ms)_: Dạ, đơn của anh Khang đã được đặt thành công.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- Phở gà size vừa, trà đá, cơm tấm sườn nướng
- Tạm tính 110.000đ + phí giao 15.000đ = **tổng 125.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao đến: 100 Hai Bà Trưng, Quận 1
- Thời gian giao dự kiến: 30–45 phút

Anh giữ mã đơn để tiện tra cứu nhé. Cảm ơn anh đã đặt món ở Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `searchMenu` ok `["tra da"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và mức tối thiểu 100.000đ đều khớp dữ liệu nhà hàng. Thời gian giao 30–45 phút cũng khớp. Mã đơn BNM-1001 và tổng 125.000đ khớp trạng thái đơn trả về._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc gạch đầu dòng dễ đọc. Chatbot không hỏi lại thông tin khách đã cung cấp, chỉ hỏi tên và số điện thoại còn thiếu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật. Chỉ có mã đơn và thông tin món, giá dành cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn ban đầu tạm tính 55.000đ, chưa đạt tối thiểu 100.000đ cho đơn giao tận nơi, và đưa ra hai lựa chọn cho khách._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi thêm cơm tấm sườn, chatbot báo tổng 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), và placeOrder cùng trạng thái đơn cũng ghi total 125000._
