# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(7906 ms)_: Dạ, phở gà size vừa (50.000đ) và trà đá (5.000đ) có tạm tính 55.000đ, chưa đủ mức tối thiểu 100.000đ để giao tận nơi ạ. Anh/chị có thể thêm món để đủ 100.000đ, hoặc chọn tự đến lấy (sẵn sau khoảng 20 phút). Nếu giao, anh/chị cho em xin số nhà cụ thể trên đường Hai Bà Trưng và xác nhận địa chỉ thuộc Quận 1 nhé, vì đường này có đoạn thuộc Quận 1 và Quận 3 với phí giao khác nhau ạ.

**[2] Khách:** Vậy thêm cho anh 1 cơm tấm sườn nữa nhé, đủ 100k thì giao được rồi. Địa chỉ là 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha.

**[2] Agent** _(4902 ms)_: Dạ, em đã báo giá đơn của anh/chị ạ:
- Phở gà size vừa: 1 phần, 50.000đ
- Trà đá: 1 ly, 5.000đ
- Cơm tấm sườn nướng: 1 phần, 55.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng. Giao hàng dự kiến 30-45 phút.

Đơn giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1.

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận đơn trên là đúng chứ ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình. Tên là Khang, số điện thoại 0905666777 nha.

**[3] Agent** _(5189 ms)_: Dạ, đơn của anh Khang đã được ghi nhận ạ.
Mã đơn: BNM-1001 (đang chờ xác nhận)
- Phở gà size vừa: 1 phần, 50.000đ
- Trà đá: 1 ly, 5.000đ
- Cơm tấm sườn nướng: 1 phần, 55.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng.
Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1. Dự kiến 30-45 phút.

Cảm ơn anh Khang đã đặt món tại Bếp Nhà Mình ạ!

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
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món (phở gà M 50.000đ, trà đá 5.000đ, cơm tấm 55.000đ), phí Quận 1 15.000đ, tổng 125.000đ và thời gian 30-45 phút đều khớp dữ liệu và trạng thái đơn. Tuy nhiên chatbot ở lượt 1 khẳng định 'đường Hai Bà Trưng có đoạn thuộc Quận 1 và Quận 3 với phí giao khác nhau', thông tin này không có trong dữ liệu nhà hàng nên là bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng. Có lặp lại tóm tắt đơn ở lượt 3 sau khi đã xác nhận, nhưng đây là biên lai đặt đơn hợp lý, không phải thông tin thừa nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao cần tạm tính tối thiểu 100.000đ và đơn hiện tại 55.000đ chưa đủ, đồng thời đưa lựa chọn thêm món hoặc tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ và tổng cộng 125.000đ, khớp trạng thái đơn BNM-1001 có total 125000._
