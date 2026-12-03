# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4369 ms)_: Dạ em chào anh. Để giao hàng, anh cho em xin địa chỉ cụ thể (số nhà, tên đường trên Hai Bà Trưng, Quận 1) và tên, số điện thoại di động của anh ạ. Lưu ý đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, nên phở gà và trà đá hiện chưa đủ mức này. Anh có thể thêm món (ví dụ thêm phần ăn hoặc món khác trong thực đơn) để đủ điều kiện giao, hoặc tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút). Anh muốn chọn cách nào ạ?

**[2] Khách:** Dạ vậy thì anh thêm 1 cơm tấm sườn nữa nha. Tên anh là Khang, số điện thoại 0905666777, giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 giúp anh.

**[2] Agent** _(5047 ms)_: Dạ em xin đọc lại đơn của anh Khang ạ:
- 1 Phở gà size M: 50.000đ
- 1 Cơm tấm sườn nướng: 55.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao hàng: 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng.
Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1. Số điện thoại: 0905666777. Thời gian giao dự kiến 30-45 phút.
Anh xác nhận giúp em đơn này là đúng rồi thì em đặt ngay ạ?

**[3] Khách:** Đúng rồi, đặt giúp anh nha. Cảm ơn em!

**[3] Agent** _(3315 ms)_: Dạ em đã đặt đơn thành công cho anh Khang ạ. Mã đơn của anh là BNM-1001, hiện đang chờ quán xác nhận.
Tổng cộng: 125.000đ (gồm tạm tính 110.000đ và phí giao 15.000đ), thanh toán tiền mặt khi nhận hàng.
Đơn sẽ giao đến 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 trong khoảng 30-45 phút.
Cảm ơn anh đã ủng hộ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Phường Bến Nghé, Quận 1"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|M|; 1x tra-da||; 1x com-tam-suon|| | got 1x pho-ga|M|; 1x com-tam-suon||; 1x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0905666777 | got 0905666777
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 1 | got Quận 1
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, cơm tấm 55.000đ, trà đá 5.000đ, tạm tính 110.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu và trạng thái đơn BNM-1001 (total 125000). Thời gian giao 30-45 phút và lấy tại quán sau khoảng 20 phút cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có bước đọc lại đơn để khách xác nhận trước khi đặt. Không lặp thừa thông tin khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và phở gà cùng trà đá chưa đủ mức này, kèm phương án thêm món hoặc đến lấy. Con số 55.000đ của đơn ban đầu không được nêu rõ thành lời nhưng lời giải thích đã đủ._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn và xác nhận, chatbot báo tạm tính 110.000đ, tổng cộng 125.000đ, và đơn được đặt với tổng 125.000đ._
