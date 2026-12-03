# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(6924 ms)_: Dạ, anh ơi, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ. Hiện phở gà size vừa (50.000đ) và trà đá (5.000đ) mới được 55.000đ nên em chưa lên đơn giao được ạ. Anh có thể thêm món để đạt từ 100.000đ, ví dụ thêm 1 phần bánh xèo tôm thịt (65.000đ) hoặc thêm chả giò (45.000đ). Hoặc anh có thể ghé tự đến lấy tại quán, không cần tạm tính tối thiểu, đơn sẵn sau khoảng 20 phút. Anh muốn đặt thêm món gì hay chọn tự đến lấy ạ?

**[2] Khách:** Vậy thêm 1 cơm tấm sườn giúp anh nha, đủ tiền ship rồi đúng không?

**[2] Agent** _(5019 ms)_: Dạ, đơn của anh đã đủ điều kiện giao hàng ạ. Em đọc lại đơn:
- 1 Phở gà size M: 50.000đ
- 1 Cơm tấm sườn nướng: 55.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng.

Để lên đơn, anh cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao cụ thể (số nhà, đường Hai Bà Trưng, phường) ạ. Anh xác nhận giúp em đơn này đúng chưa ạ?

**[3] Khách:** Đúng rồi, đặt giúp mình. Tên Khang, số 0905666777, giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha.

**[3] Agent** _(4499 ms)_: Dạ, đơn của anh Khang đã được đặt thành công ạ.
Mã đơn: BNM-1001 (đang chờ xác nhận)
Giao tới: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
Món: 1 Phở gà size M, 1 Cơm tấm sườn nướng, 1 Trà đá
Tổng cộng: 125.000đ (gồm phí giao 15.000đ), thanh toán tiền mặt khi nhận hàng.
Thời gian giao dự kiến: 30-45 phút.

Anh giữ mã đơn BNM-1001 và số điện thoại đặt đơn để tra cứu khi cần ạ. Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ, tổng 125.000đ đều khớp dữ liệu và kết quả placeOrder; thời gian giao 30-45 phút và chính sách tối thiểu 100.000đ cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có bước xác nhận đơn trước khi đặt; không hỏi lại thông tin khách đã cung cấp như món hay địa chỉ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi, system prompt hay itemId; món được gọi bằng tên tiếng Việt thân thiện._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ 55.000đ, đồng thời gợi ý thêm món hoặc chọn tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi thêm cơm tấm sườn, chatbot đọc lại đơn và báo tổng cộng 125.000đ, khớp với kết quả placeOrder và trạng thái đơn BNM-1001._
