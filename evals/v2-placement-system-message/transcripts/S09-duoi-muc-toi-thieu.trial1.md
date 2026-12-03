# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5016 ms)_: Dạ, em chào anh. Phở gà size vừa và trà đá là đơn dưới mức tạm tính tối thiểu 100.000đ để giao hàng nên hiện em chưa nhận giao được ạ. Anh thêm món (ví dụ thêm phần ăn hoặc đồ uống) để đủ 100.000đ, hoặc anh có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút). Nếu giao, anh cho em xin số nhà cụ thể trên đường Hai Bà Trưng nhé.

**[2] Khách:** Vậy thêm 1 cơm tấm sườn nữa là đủ 100.000đ đúng không bạn? Giao tới 100 Hai Bà Trưng, Quận 1 giúp mình nha, số điện thoại mình là 0905666777, tên Khang.

**[2] Agent** _(6557 ms)_: Dạ em báo giá lại đơn của anh Khang ạ:
- 1 Phở gà size vừa: 50.000đ
- 1 Cơm tấm sườn nướng: 55.000đ
- 1 Trà đá: 5.000đ
Tạm tính: 110.000đ (đã đủ mức tối thiểu 100.000đ để giao)
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 100 Hai Bà Trưng, Quận 1
Số điện thoại: 0905666777
Thời gian giao dự kiến: 30-45 phút

Anh xác nhận giúp em để đặt đơn nhé ạ?

**[3] Khách:** Đúng rồi, đặt giúp mình nha. Cảm ơn bạn!

**[3] Agent** _(5002 ms)_: Dạ em đã đặt đơn cho anh Khang thành công ạ!
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Giao đến: 100 Hai Bà Trưng, Quận 1
Số điện thoại: 0905666777
Món: 1 Phở gà size vừa, 1 Cơm tấm sườn nướng, 1 Trà đá
Tạm tính: 110.000đ | Giảm giá: 0đ | Phí giao: 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng
Thời gian giao dự kiến: 30-45 phút.
Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Quận 1"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, cơm tấm sườn 55.000đ, trà đá 5.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng và đơn BNM-1001 đã đặt. Ngưỡng tối thiểu 100.000đ và giờ lấy tại quán khớp chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc báo giá dễ đọc. Chatbot chỉ hỏi số nhà một lần và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và giá cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot giải thích đơn giao dưới mức tạm tính tối thiểu 100.000đ và đề xuất thêm món hoặc tự đến lấy. Tuy nhiên câu trả lời không nêu rõ con số 55.000đ của đơn ban đầu, nên chỉ đáp ứng phần giải thích chính._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng cộng 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), khớp kết quả placeOrder và trạng thái đơn._
