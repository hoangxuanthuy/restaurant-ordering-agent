# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5802 ms)_: Dạ, em báo giá đơn giao tận nơi thì hiện tạm tính là 55.000đ, chưa đạt mức tối thiểu 100.000đ để giao hàng. Anh/chị có thể thêm món (ví dụ thêm phần cơm, chả giò hoặc món khác) để đủ 100.000đ rồi em báo giá lại. Nếu không, anh/chị có thể tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), đơn sẵn sau khoảng 20 phút. Anh/chị muốn thêm món gì hoặc chọn hình thức nào ạ?

**[2] Khách:** Vậy thêm cho anh 1 cơm tấm sườn nha, rồi báo giá lại giúp anh với.

**[2] Agent** _(5349 ms)_: Dạ, em báo giá lại đơn giao tận nơi Quận 1 cho anh:
- Phở gà size M x1: 50.000đ
- Trà đá x1: 5.000đ
- Cơm tấm sườn nướng x1: 55.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng cộng: 125.000đ (thanh toán tiền mặt khi nhận hàng)

Để lên đơn, anh cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể (số nhà, đường Hai Bà Trưng, phường)

Anh kiểm tra giúp em các món và tổng tiền, nếu đúng thì anh xác nhận "đúng rồi" hoặc "ok đặt đi" để em tạo đơn ạ.

**[3] Khách:** Dạ ok, tổng 125.000đ cũng được. Tên anh là Khang, số 0905666777, địa chỉ 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1. Đúng rồi, đặt giúp anh nha.

**[3] Agent** _(4227 ms)_: Dạ, đơn của anh Khang đã được tạo thành công ạ.

Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món:
- Phở gà size M x1: 50.000đ
- Trà đá x1: 5.000đ
- Cơm tấm sườn nướng x1: 55.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
Thời gian giao dự kiến: 30-45 phút.

Anh giữ mã đơn BNM-1001 cùng số điện thoại đặt để tra cứu hoặc huỷ đơn khi cần. Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu menu và backend (placeOrder ok, trạng thái pending). Mức tối thiểu 100.000đ và thời gian pickup 20 phút cũng đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; khi thêm món chatbot báo lại đầy đủ và chỉ hỏi những thông tin còn thiếu (tên, SĐT, địa chỉ), không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và các thông tin khách cần._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot giải thích rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn ban đầu chỉ 55.000đ, đồng thời gợi ý thêm món hoặc chọn tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo lại tạm tính 110.000đ, phí giao 15.000đ và tổng cộng 125.000đ, khớp kết quả đơn đã đặt._
