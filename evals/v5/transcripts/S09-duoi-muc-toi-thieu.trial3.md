# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(3731 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, còn đơn hiện tại mới khoảng 55.000đ ạ.

Anh có thể thêm món để đủ tối thiểu, hoặc chọn tự đến lấy tại quán (không cần tối thiểu, sẵn sau khoảng 20 phút). Anh muốn thêm món gì hay chọn cách nào ạ?

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn nha, đủ tối thiểu rồi thì giao tới Hai Bà Trưng giúp anh.

**[2] Agent** _(3976 ms)_: Đơn hiện tại của anh:

- 1 Phở gà (size Vừa): 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
**Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng.

Để em lên đơn, anh cho em:
1. Số nhà cụ thể trên đường Hai Bà Trưng (địa chỉ đầy đủ để shipper tìm đúng)
2. Tên người nhận
3. Số điện thoại di động 10 số

Anh xác nhận giúp em là đặt đơn này chứ ạ?

**[3] Khách:** Dạ đúng rồi em. Địa chỉ là 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, tên anh là Khang, số điện thoại 0905666777. Đặt giúp anh nha.

**[3] Agent** _(2805 ms)_: Đơn của anh Khang đã được tạo: **mã BNM-1001**, đang chờ xác nhận.

- 1 Phở gà (size Vừa)
- 1 Trà đá
- 1 Cơm tấm sườn nướng

Tổng cộng: 125.000đ (đã gồm phí giao 15.000đ), thanh toán tiền mặt khi nhận hàng.
Giao đến 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 trong khoảng 30–45 phút.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, TP.HCM"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder (BNM-1001 tổng 125.000đ)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, trình bày tóm tắt đơn và các thông tin cần thiết ngắn gọn; không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ khoảng 55.000đ, đồng thời gợi ý thêm món hoặc tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng 125.000đ, khớp kết quả backend._
