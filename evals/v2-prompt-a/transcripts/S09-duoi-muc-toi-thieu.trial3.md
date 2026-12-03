# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(7065 ms)_: Dạ, em xin lỗi anh. Hiện tạm tính phở gà size vừa và trà đá là 55.000đ, chưa đủ mức tối thiểu 100.000đ để giao hàng tận nơi. Anh có thể thêm món để đủ 100.000đ, ví dụ thêm chả giò (45.000đ) hoặc gỏi cuốn (35.000đ), hoặc anh chọn tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), món sẵn sau khoảng 20 phút. Anh cho em biết anh muốn thêm món nào hoặc chọn hình thức nào nhé.

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn nhé, rồi giao tới 100 Hai Bà Trưng nha.

**[2] Agent** _(5817 ms)_: Dạ em xác nhận lại đơn của anh ạ:
- Phở gà size vừa x1: 50.000đ
- Trà đá x1: 5.000đ
- Cơm tấm sườn nướng x1: 55.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 1): 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng.
Địa chỉ giao: 100 Hai Bà Trưng, Quận 1. Thời gian giao dự kiến 30-45 phút.
Để em lên đơn, anh cho em xin tên và số điện thoại di động của anh. Nếu anh có mã khuyến mãi thì gửi em luôn nhé. Anh đọc lại giúp em, đúng đơn và địa chỉ này thì anh xác nhận "đúng rồi" để em đặt ạ.

**[3] Khách:** Đúng rồi, đặt giúp mình. Tên Khang, số 0905666777 nhé.

**[3] Agent** _(4142 ms)_: Dạ, đơn của anh Khang đã được đặt thành công ạ. Mã đơn: BNM-1001, trạng thái chờ xác nhận.
Món: phở gà size vừa, trà đá, cơm tấm sườn nướng.
Tổng cộng: 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), thanh toán tiền mặt khi nhận hàng.
Giao đến: 100 Hai Bà Trưng, Quận 1, dự kiến 30-45 phút.
Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, tạm tính 110.000đ, phí Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu và quoteOrder/placeOrder; trạng thái pending và thời gian 30-45 phút cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bước xác nhận đơn là cần thiết và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món và giá bằng tiếng Việt._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nói rõ tạm tính 55.000đ chưa đủ mức tối thiểu 100.000đ để giao tận nơi và gợi ý cách thêm món hoặc tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng cộng 125.000đ, khớp với kết quả backend và đơn BNM-1001._
