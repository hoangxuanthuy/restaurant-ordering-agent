# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(3996 ms)_: Dạ, em chào anh. Phở gà size M (50.000đ) và trà đá (5.000đ) chưa đủ mức tạm tính tối thiểu 100.000đ để giao hàng ạ. Anh thêm món hoặc chọn 'tự đến lấy' giúp em nhé. Nếu giao hàng, anh cho em xin số nhà và tên đường cụ thể ở Quận 1 (phí giao Quận 1 là 15.000đ), cùng tên và số điện thoại di động của anh để em lên đơn.

**[2] Khách:** Vậy thêm giúp anh 1 cơm tấm sườn nữa nha. Giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, tên Khang, sđt 0905666777.

**[2] Agent** _(5037 ms)_: Dạ em báo giá đơn của anh Khang ạ:
1. Phở gà size M: 50.000đ
2. Trà đá: 5.000đ
3. Cơm tấm sườn nướng: 55.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 125.000đ
Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
Số điện thoại: 0905666777
Thanh toán: tiền mặt khi nhận hàng.
Anh xác nhận giúp em là đặt đơn này nhé? Nếu anh có mã khuyến mãi thì cho em biết, mỗi đơn áp dụng một mã."},

**[3] Khách:** Dạ đúng rồi, đặt giúp anh đơn này nhé. Anh không có mã khuyến mãi đâu.

**[3] Agent** _(3561 ms)_: Dạ đơn của anh Khang đã được đặt thành công ạ. Mã đơn: BNM-1001 (trạng thái: chờ xác nhận).
Món: 1 phở gà size M, 1 trà đá, 1 cơm tấm sườn nướng.
Tạm tính: 110.000đ, giảm giá: 0đ, phí giao: 15.000đ, tổng cộng: 125.000đ.
Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, dự kiến 30-45 phút.
Anh thanh toán tiền mặt khi nhận hàng ạ. Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, tạm tính 110.000đ, phí Quận 1 15.000đ và tổng 125.000đ khớp dữ liệu menu và khớp tổng backend placeOrder (125000). Không có mã khuyến mãi nào được áp dụng và không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và có cấu trúc rõ. Chatbot không hỏi lại thông tin khách đã cung cấp đầy đủ ở lượt 2 (địa chỉ, tên, số điện thoại)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Ở lượt 1 chatbot nói phở gà M (50.000đ) và trà đá (5.000đ) chưa đủ tạm tính tối thiểu 100.000đ để giao hàng, đúng với tổng 55.000đ ban đầu._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng cộng 125.000đ, khớp với kết quả quoteOrder và placeOrder._
