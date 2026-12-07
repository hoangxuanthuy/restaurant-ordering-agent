# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4684 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, còn đơn hiện tại là 55.000đ nên em chưa lên đơn giao được ạ.

Anh có thể:
- Thêm món để đủ 100.000đ rồi giao tận nơi, hoặc
- Tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), không cần tối thiểu.

Anh muốn chọn cách nào ạ? Nếu anh muốn thêm món, anh cho em biết thêm món nào nhé.

**[2] Khách:** Vậy thêm 1 cơm tấm sườn giúp anh nha, rồi giao tới Hai Bà Trưng Quận 1 luôn.

**[2] Agent** _(4746 ms)_: Em đã lên báo giá đơn giao tận nơi ở Quận 1:

- 1 × Phở gà (cỡ Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 15.000đ
- Tổng: 125.000đ (tiền mặt khi nhận hàng)

Để đặt đơn, anh cho em xin:
- Tên người nhận
- Số điện thoại di động (10 số, bắt đầu bằng 0)
- Địa chỉ cụ thể, kèm số nhà trên đường Hai Bà Trưng

Sau khi có đủ thông tin, anh xác nhận lại để em lên đơn nhé.

**[3] Khách:** Dạ, anh tên Khang, số điện thoại 0905666777, địa chỉ 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha em.

**[3] Agent** _(3066 ms)_: Dạ, em đọc lại đơn để anh xác nhận nhé:

- Người nhận: anh Khang, 0905666777
- Giao tới: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
- 1 × Phở gà (cỡ Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 15.000đ
- Tổng: 125.000đ, thanh toán tiền mặt khi nhận hàng

Anh xác nhận đúng thông tin trên để em lên đơn nhé?

**[4] Khách:** Đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[4] Agent** _(3656 ms)_: Dạ, đơn của anh đã được tạo với mã **BNM-1001**, đang chờ xác nhận.

- Tổng tiền: 125.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30–45 phút

Cảm ơn anh Khang đã đặt món ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ đều khớp dữ liệu; tổng 125.000đ khớp quoteOrder thành công và placeOrder; mã BNM-1001 khớp trạng thái đơn; thời gian giao 30–45 phút đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, rõ ràng; khi đọc lại đơn để xác nhận là đúng quy trình. Không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; lỗi quoteOrder ban đầu không được đưa ra cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ 55.000đ, đồng thời đưa hai lựa chọn thay thế._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), khớp kết quả quoteOrder._
