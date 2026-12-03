# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(6978 ms)_: Dạ em chào anh. Đơn giao tận nơi hiện tạm tính 55.000đ (1 phở gà size vừa và 1 trà đá), chưa đủ mức tối thiểu 100.000đ để giao hàng nên em chưa báo giá được ạ. Anh có thể thêm món để đủ 100.000đ để giao tới Quận 1, hoặc nếu không tiện thêm món, anh có thể tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), đơn sẵn sau khoảng 20 phút. Anh cho em biết anh muốn chọn cách nào nhé ạ?

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn nữa để đủ 100.000đ rồi ship giúp anh nha.

**[2] Agent** _(3980 ms)_: Dạ em xin đọc lại đơn của anh ạ:
- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 1): 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng.

Để em lên đơn, anh cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao cụ thể (số nhà, đường Hai Bà Trưng, phường) ạ. Anh xác nhận giúp em đơn trên là đúng nhé?

**[3] Khách:** Đúng rồi, đặt giúp mình nha. Tên Khang, số 0905666777, giao tại 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nhé.

**[3] Agent** _(4571 ms)_: Dạ em đã đặt đơn thành công cho anh Khang ạ.

Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Giao tới: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
Món: 1 Phở gà size vừa, 1 Trà đá, 1 Cơm tấm sườn nướng
Tạm tính: 110.000đ
Phí giao hàng: 15.000đ
Tổng cộng: 125.000đ (thanh toán tiền mặt khi nhận hàng)

Đơn dự kiến giao trong khoảng 30-45 phút. Anh vui lòng giữ máy để nhận cuộc gọi xác nhận từ quán. Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ, tạm tính 110.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng; mã đơn BNM-1001 và tổng 125.000đ khớp trạng thái đơn backend; thời gian giao 30-45 phút đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và có cấu trúc rõ ràng; việc đọc lại tóm tắt đơn trước khi đặt là yêu cầu chính sách nên không tính là thừa, và chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; lỗi quoteOrder ban đầu không được đưa ra cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ tạm tính 55.000đ chưa đủ mức tối thiểu 100.000đ để giao hàng và đưa ra lựa chọn thêm món hoặc tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi thêm cơm tấm sườn, chatbot báo tổng cộng 125.000đ, khớp với trạng thái đơn backend và kết quả placeOrder._
