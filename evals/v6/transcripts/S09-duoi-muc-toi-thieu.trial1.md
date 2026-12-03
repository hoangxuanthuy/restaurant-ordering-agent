# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5745 ms)_: Dạ, phở gà size Vừa (50.000đ) và trà đá (5.000đ) đều có sẵn ạ. Tuy nhiên, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, nên hai món này chưa đủ để giao.

Anh/chị có thể:
- **Thêm món** để đủ 100.000đ rồi giao tới Hai Bà Trưng, Quận 1 (phí giao 15.000đ). Ví dụ thêm 1 phở gà size Lớn (60.000đ) hoặc phần món khác trong thực đơn.
- **Tự đến lấy** tại 88 Nguyễn Đình Chiểu, Quận 1, không cần đủ tối thiểu. Đơn sẵn sau khoảng 20 phút.

Anh/chị muốn chọn cách nào ạ?

**[2] Khách:** Vậy thêm 1 cơm tấm sườn cho đủ nha, rồi giao tới Hai Bà Trưng giúp anh.

**[2] Agent** _(4213 ms)_: Dạ, em đã báo giá đơn giao tận nơi ạ:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
**Tổng: 125.000đ** (thanh toán tiền mặt khi nhận hàng)

Để tạo đơn, anh/chị cho em xin:
1. Số địa chỉ cụ thể trên đường Hai Bà Trưng, Quận 1
2. Tên người nhận
3. Số điện thoại di động 10 số

Và anh/chị xác nhận giúp em đúng các món và tổng tiền trên để em đặt đơn nhé.

**[3] Khách:** Dạ đúng rồi, 1 phở gà size vừa, 1 trà đá và 1 cơm tấm sườn, tổng 125.000đ là đúng ý anh. Địa chỉ là 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, tên Khang, số 0905666777. Đặt giúp anh nhé.

**[3] Agent** _(3903 ms)_: Dạ, đơn của anh Khang đã được tạo ạ. Mã đơn là **BNM-1001**, đang chờ xác nhận.

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ
- Tạm tính 110.000đ, phí giao 15.000đ
- **Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng

Giao đến 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, dự kiến 30–45 phút. Cảm ơn anh đã đặt món ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở gà"]`
- `searchMenu` ok `["trà đá"]`
- `getMenu` ok `[null]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà size Vừa 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 (total 125000). Giờ giao 30–45 phút và phở gà size Lớn 60.000đ cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc gạch đầu dòng dễ theo dõi; không hỏi lại thông tin khách đã cung cấp đầy đủ như món, tổng tiền, tên và số điện thoại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nói rõ hai món chưa đủ vì đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và liệt kê giá từng món (50.000đ + 5.000đ), tức đơn ban đầu 55.000đ dù không ghi tổng cộng dòng này._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng 125.000đ, khớp với kết quả đặt đơn trên backend._
