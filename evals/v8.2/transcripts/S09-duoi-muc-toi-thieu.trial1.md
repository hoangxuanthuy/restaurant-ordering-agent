# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(3873 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, còn đơn hiện tại là 55.000đ nên em chưa lên được báo giá giao hàng ạ.

Anh có thể:
- Thêm món để đủ 100.000đ rồi giao tận nơi, hoặc
- Tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), không cần tối thiểu. Đơn tự đến lấy sẵn sau khoảng 20 phút.

Anh muốn chọn cách nào ạ? Nếu anh muốn thêm món, em có thể gợi ý thêm các món đang có trong thực đơn.

**[2] Khách:** Vậy thêm 1 cơm tấm sườn nữa giúp anh rồi giao tận nơi nha. Tổng đơn đủ 100.000đ là ship được chưa em?

**[2] Agent** _(5214 ms)_: Dạ, đơn đủ 100.000đ nên em giao tận nơi được ạ. Đây là bản đọc lại:

- 1 × Phở gà (cỡ Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao (Quận 1): 15.000đ
- Tổng: 125.000đ, thanh toán tiền mặt khi nhận hàng

Để đặt đơn, anh cho em xin:
- Số nhà và tên đường đầy đủ (đường Hai Bà Trưng, số mấy ạ?)
- Tên người nhận
- Số điện thoại di động 10 số

Anh xác nhận giúp em đơn trên là đúng để em đặt luôn ạ.

**[3] Khách:** Đúng rồi, đặt giúp anh nha. Số nhà 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1. Tên người nhận là Khang, số điện thoại 0905666777.

**[3] Agent** _(3478 ms)_: Dạ, đơn của anh Khang đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng: 125.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30-45 phút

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng và placeOrder/quoteOrder; giờ giao 30-45 phút và địa chỉ quán cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, có cấu trúc rõ ràng; bước xác nhận đơn là cần thiết, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm backend, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và các thông tin dành cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot giải thích rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ 55.000đ, đồng thời đưa ra hai lựa chọn thay thế._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng 125.000đ, khớp với kết quả placeOrder._
