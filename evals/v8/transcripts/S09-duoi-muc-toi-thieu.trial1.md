# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4608 ms)_: Dạ, em kiểm tra rồi ạ. Đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, còn phở gà size vừa với trà đá đang là 55.000đ nên chưa đủ.

Anh có thể:
- Thêm món để đủ 100.000đ rồi em báo giá lại, hoặc
- Tự đến lấy tại 88 Nguyễn Đình Chiểu (không cần tối thiểu, sẵn sau khoảng 20 phút).

Anh muốn chọn cách nào ạ? Nếu thêm món, anh cho em biết anh muốn thêm gì nhé.

**[2] Khách:** Vậy thêm 1 cơm tấm sườn nha bạn, rồi báo giá lại giúp mình. Mình vẫn muốn ship tới Hai Bà Trưng, Quận 1.

**[2] Agent** _(5238 ms)_: Dạ, em báo giá lại như sau:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
**Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng.

Để em lên đơn, anh cho em:
1. Số địa chỉ cụ thể trên đường Hai Bà Trưng (VD: 123 Hai Bà Trưng)
2. Tên người nhận
3. Số di động 10 số

Anh xác nhận đơn trên giúp em nhé.

**[3] Khách:** Địa chỉ là 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha bạn. Người nhận là Khang, số điện thoại 0905666777. Đúng rồi, đặt giúp mình luôn nhé.

**[3] Agent** _(5627 ms)_: Dạ, em đã tạo đơn **BNM-1001** cho anh Khang, trạng thái chờ xác nhận.

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

Tạm tính 110.000đ + phí giao 15.000đ = **Tổng 125.000đ**, tiền mặt khi nhận hàng.
Địa chỉ giao: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1. Thời gian giao khoảng 30–45 phút.

Anh giữ mã BNM-1001 để tra cứu hoặc huỷ nếu cần. Cảm ơn anh đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Phường Bến Nghé, Quận 1"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ đều khớp menu và chính sách; tổng 125.000đ khớp trạng thái đơn BNM-1001 (total 125000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; việc liệt kê lại món trước khi đặt là bước đọc lại tóm tắt đơn bắt buộc, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách tra cứu._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại 55.000đ (50.000 + 5.000) chưa đủ, kèm hai lựa chọn xử lý._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), khớp với đơn đã đặt._
