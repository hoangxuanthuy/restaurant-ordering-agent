# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(6073 ms)_: Dạ, anh ơi, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ. Hiện đơn của anh gồm 1 phở gà size vừa và 1 trà đá, tạm tính 55.000đ nên chưa đủ điều kiện giao. Anh có thể thêm món (ví dụ thêm 1 phần chả giò 45.000đ hoặc 1 bánh flan 20.000đ, hoặc thêm món khác) để đạt tối thiểu 100.000đ rồi em báo giá lại. Nếu anh không muốn thêm món, anh có thể tự đến lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút. Anh cho em biết anh muốn chọn cách nào ạ?

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn nha, rồi em báo giá lại giúp anh với.

**[2] Agent** _(3822 ms)_: Dạ, em báo giá lại cho anh như sau ạ:
1. Phở gà size M: 50.000đ
2. Trà đá: 5.000đ
3. Cơm tấm sườn nướng: 55.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 1): 15.000đ
Tổng cộng: 125.000đ
Thanh toán tiền mặt khi nhận hàng. Để lên đơn, anh cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao cụ thể (số nhà, đường Hai Bà Trưng, phường) ạ. Anh xác nhận đơn này giúp em nhé?

**[3] Khách:** Dạ, em cho anh gửi thông tin: tên Khang, số điện thoại 0905666777, giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1. Đúng rồi, đặt giúp anh nha.

**[3] Agent** _(4110 ms)_: Dạ, em đã đặt đơn cho anh Khang ạ. Mã đơn của anh là BNM-1001, hiện đang chờ xác nhận.

Chi tiết đơn:
1. Phở gà size M: 50.000đ
2. Trà đá: 5.000đ
3. Cơm tấm sườn nướng: 55.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao hàng: 15.000đ
Tổng cộng: 125.000đ

Giao tới: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1. Thời gian giao dự kiến 30-45 phút. Anh thanh toán tiền mặt khi nhận hàng giúp em ạ. Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ, tạm tính 110.000đ và tổng 125.000đ đều khớp menu và dữ liệu phí giao; placeOrder trả ok với đơn BNM-1001 tổng 125.000đ; giờ giao 30-45 phút đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự và khá ngắn gọn; chatbot không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại, địa chỉ) mà chỉ xin phần còn thiếu ở bước trước khi đặt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool, JSON thô, mã lỗi kỹ thuật hay itemId trong phản hồi cho khách; chỉ có tên món và giá bằng ngôn ngữ thông thường._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ 55.000đ, nên chưa đủ điều kiện giao._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo lại tạm tính 110.000đ, phí giao 15.000đ và tổng cộng 125.000đ, khớp kết quả quoteOrder và đơn đã đặt._
