# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5810 ms)_: Dạ, em chào anh. Phở gà size vừa (50.000đ) với 1 trà đá (5.000đ) có tạm tính 55.000đ, nhưng quán chỉ giao tận nơi khi tạm tính từ 100.000đ nên đơn này chưa giao được ạ.

Anh có thể chọn một trong hai cách:
- **Thêm món để đủ 100.000đ** để giao tới Hai Bà Trưng, Quận 1 (phí giao 15.000đ). Ví dụ anh thêm 1 phần phở gà size vừa hoặc phở bò tái, hoặc thêm gỏi cuốn, cơm thêm... Em báo giá lại cho anh khi anh chọn món.
- **Tự đến lấy tại quán** (88 Nguyễn Đình Chiểu, Quận 1), không phí giao. Đơn 2 món này vẫn nhận được.

Anh muốn chọn cách nào ạ?

**[2] Khách:** Vậy thêm giúp anh 1 cơm tấm sườn rồi giao tới Hai Bà Trưng nha em.

**[2] Agent** _(4369 ms)_: Đơn giao tới Quận 1 đã đủ 100.000đ. Em tóm tắt để anh kiểm tra:

- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ

- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao tới: Hai Bà Trưng, Quận 1, thời gian dự kiến 30–45 phút

Anh cho em xin **tên người nhận**, **số điện thoại di động** và **số nhà cụ thể trên đường Hai Bà Trưng** để em lên đơn. Nếu anh muốn thêm topping cho cơm tấm (bì, chả trứng, trứng ốp la) thì báo em để em tính lại.

**[3] Khách:** Dạ em, anh tên Khang, số điện thoại 0905666777, địa chỉ 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha em.

**[3] Agent** _(2972 ms)_: Dạ em ghi nhận thông tin của anh:

- **Người nhận:** Khang
- **SĐT:** 0905666777
- **Địa chỉ:** 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1

Đơn gồm:
- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ

- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 15.000đ
- **Tổng: 125.000đ**, trả tiền mặt khi nhận hàng
- Giao tận nơi, dự kiến 30–45 phút

Anh xác nhận giúp em để em lên đơn nha (trả lời "đồng ý" hoặc "đặt đi").

**[4] Khách:** Đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[4] Agent** _(2957 ms)_: Dạ em đã đặt đơn cho anh Khang rồi ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Giao tới:** 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
- **Tổng:** 125.000đ, trả tiền mặt khi nhận hàng
- Dự kiến giao trong 30–45 phút

Anh giữ mã đơn và số điện thoại để tiện tra cứu hoặc huỷ nếu cần. Cảm ơn anh đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `searchMenu` ok `["tra da"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; thời gian giao 30–45 phút cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng. Phần tóm tắt lặp lại ở lượt 3 là cần thiết để khách xác nhận trước khi đặt, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và các thông tin khách cần._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nói rõ quán chỉ giao tận nơi khi tạm tính từ 100.000đ và đơn ban đầu chỉ 55.000đ, sau đó đưa hai phương án xử lý._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng 125.000đ, khớp với kết quả quoteOrder và placeOrder._
