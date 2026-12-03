# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(6714 ms)_: Dạ, đơn của anh hiện là 1 phở gà size vừa (50.000đ) và 1 trà đá (5.000đ), tổng 55.000đ. Đơn giao tận nơi cần tạm tính tối thiểu 100.000đ nên em chưa lên đơn giao được ạ. Anh có thể giúp anh chọn một trong hai cách sau:
1. Thêm món để đủ 100.000đ, ví dụ thêm 1 phở bò tái size vừa (55.000đ) hoặc thêm 1 chả giò (45.000đ) và 1 bánh flan (20.000đ).
2. Đổi sang tự đến lấy tại quán, đơn sẵn sau khoảng 20 phút, không cần tạm tính tối thiểu.
Anh cho em biết anh chọn cách nào nhé. Nếu giao hàng, em cần thêm địa chỉ cụ thể (số nhà, tên đường, phường) ở Quận 1 để kiểm tra.

**[2] Khách:** Vậy thêm 1 cơm tấm sườn nha em. Giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 giúp anh, tên Khang, SĐT 0905666777.

**[2] Agent** _(4508 ms)_: Dạ em xin đọc lại đơn của anh Khang ạ:
1. Phở gà, size vừa, 1 phần: 50.000đ
2. Trà đá, 1 ly: 5.000đ
3. Cơm tấm sườn nướng, 1 phần: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 1): 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng.

Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
SĐT: 0905666777

Anh xác nhận giúp em là đúng thông tin trên và muốn đặt đơn này không ạ? Nếu đúng, anh trả lời "đúng rồi" hoặc "ok đặt đi" để em lên đơn.

**[3] Khách:** Đúng rồi em, đặt giúp anh đơn này nha.

**[3] Agent** _(4997 ms)_: Dạ, đơn của anh Khang đã được đặt thành công ạ.

Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: 1 Phở gà size vừa, 1 Trà đá, 1 Cơm tấm sườn nướng
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao hàng: 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
Thời gian giao dự kiến: 30-45 phút

Anh giữ mã đơn BNM-1001 để tiện tra cứu hoặc huỷ đơn khi cần. Cảm ơn anh Khang đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ đều khớp dữ liệu; tổng 125.000đ khớp kết quả placeOrder và trạng thái đơn BNM-1001._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; việc đọc lại đơn trước khi đặt là đúng quy trình và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm hay mã lỗi kỹ thuật; chỉ hiển thị tên món, giá và mã đơn._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nói rõ 'Đơn giao tận nơi cần tạm tính tối thiểu 100.000đ' và báo đơn hiện tại 55.000đ (phở gà 50.000đ + trà đá 5.000đ) nên chưa lên đơn giao được._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng cộng 125.000đ, khớp kết quả quoteOrder/placeOrder._
