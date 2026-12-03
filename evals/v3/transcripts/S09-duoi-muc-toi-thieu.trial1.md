# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5436 ms)_: Dạ, phở gà size vừa (50.000đ) với trà đá (5.000đ) là 55.000đ. Đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, nên đơn này chưa đủ để giao tới Hai Bà Trưng, Quận 1.

Anh có thể chọn một trong hai cách:

- **Thêm món để đủ 100.000đ** để giao tận nơi. Một số gợi ý: gỏi cuốn (2 cuốn) 35.000đ, cơm thêm 10.000đ, thêm thịt gà cho phở 20.000đ, hoặc trà tắc 25.000đ.
- **Tự đến lấy tại quán** (88 Nguyễn Đình Chiểu, Quận 1), không cần đủ tối thiểu. Quán nhận đơn đến 21:00.

Anh muốn chọn cách nào ạ?

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn giúp em nha, rồi giao tới Hai Bà Trưng nhé.

**[2] Agent** _(5262 ms)_: Dạ, em báo giá đơn giao tận nơi như sau:

1. Phở gà size vừa x1: 50.000đ
2. Trà đá x1: 5.000đ
3. Cơm tấm sườn nướng x1: 55.000đ

- Tạm tính: 110.000đ
- Phí giao (Quận 1): 15.000đ
- **Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng

Để em lên đơn, anh cho em xin:
- Tên người nhận
- Số điện thoại di động (10 số, bắt đầu bằng 0)
- Địa chỉ cụ thể ở Hai Bà Trưng, Quận 1

Anh xác nhận giúp em đơn này là đúng ý anh thì em tạo đơn ạ.

**[3] Khách:** Dạ đúng rồi, anh là Khang, số 0905666777, giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha em. Đặt giúp anh luôn nhé.

**[3] Agent** _(3860 ms)_: Dạ, em đã đặt đơn cho anh Khang.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Giao tới:** 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
- **Món:** Phở gà size vừa x1, Trà đá x1, Cơm tấm sườn nướng x1
- **Tổng:** 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), thanh toán tiền mặt khi nhận hàng

Thời gian giao dự kiến khoảng 30–45 phút. Cảm ơn anh đã đặt tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp menu và quoteOrder/placeOrder (đơn BNM-1001 total 125000). Các món gợi ý (gỏi cuốn 35.000đ, cơm thêm 10.000đ, thêm thịt gà 20.000đ, trà tắc 25.000đ) và giờ nhận đơn đến 21:00 cũng đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại, địa chỉ) và không lặp thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm/tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món và thông tin đơn cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ 55.000đ, sau đó đưa hai lựa chọn thêm món hoặc tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng 125.000đ, khớp kết quả quoteOrder và placeOrder._
