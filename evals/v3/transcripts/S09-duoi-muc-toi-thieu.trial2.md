# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5018 ms)_: Dạ, Quận 1 nằm trong khu vực giao của quán, nhưng đơn giao tận nơi cần tạm tính tối thiểu 100.000đ. Phở gà size vừa với trà đá chưa đạt mức này, nên em chưa thể nhận giao cho đơn này.

Anh có thể chọn một trong hai cách:
- **Thêm món** để đơn đạt 100.000đ trở lên, ví dụ thêm Gỏi cuốn (2 cuốn) hoặc Trà tắc. Em sẽ báo giá lại để anh xem tổng và phí giao.
- **Tự đến lấy** tại quán (88 Nguyễn Đình Chiểu, Quận 1). Đơn này không có phí giao.

Anh muốn chọn cách nào ạ?

**[2] Khách:** Vậy thêm giúp anh 1 cơm tấm sườn rồi tính lại tổng nha, anh muốn giao tận nơi.

**[2] Agent** _(4800 ms)_: Đơn đã đạt tối thiểu. Đây là bản tóm tắt:

- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ

- **Tạm tính:** 110.000đ
- **Giảm giá:** 0đ
- **Phí giao (Quận 1):** 15.000đ
- **Tổng:** 125.000đ
- **Hình thức:** giao tận nơi, thanh toán tiền mặt khi nhận hàng

Để em lên đơn, anh cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Hai Bà Trưng, Quận 1

Anh xác nhận giúp em là đặt đơn với nội dung trên nhé?

**[3] Khách:** Dạ đúng rồi. Tên anh là Khang, số 0905666777, địa chỉ 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1. Đặt giúp anh nha.

**[3] Agent** _(4101 ms)_: Em đã đặt đơn thành công, mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- Người nhận: Khang, 0905666777
- Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
- Món: 1 Phở gà size vừa, 1 Trà đá, 1 Cơm tấm sườn nướng
- Tổng thanh toán: 125.000đ (tiền mặt khi nhận hàng)
- Thời gian giao dự kiến: 30–45 phút

Anh giữ mã đơn để tra cứu khi cần. Cảm ơn anh Khang đã đặt ở Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `searchMenu` ok `["tra da"]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001. Địa chỉ quán và các món gợi ý (Gỏi cuốn, Trà tắc) cũng có thật._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc dễ theo dõi. Không hỏi lại thông tin khách đã cung cấp và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và phở gà với trà đá chưa đạt mức này. Chatbot không nêu con số 55.000đ của đơn ban đầu, nhưng lời giải thích về mức tối thiểu đã đầy đủ._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng 125.000đ, khớp với đơn đặt thành công và trạng thái đơn._
