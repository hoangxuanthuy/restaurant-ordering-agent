# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(5652 ms)_: Dạ, em đã báo giá đơn của anh/chị như sau:

- 2 × Phở bò tái (size Lớn): 130.000đ
- 1 × Trà tắc: 25.000đ
- Tạm tính: 155.000đ
- Giảm giá: 0đ
- Phí giao (Quận 3): 15.000đ
- **Tổng: 170.000đ** (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể ở Quận 3

Anh/chị cũng có mã khuyến mãi nào muốn dùng không ạ?

**[2] Khách:** Dạ mình tên Lan, số điện thoại 0901234567. Địa chỉ là 12 Lê Văn Sỹ, Phường 11, Quận 3 nhé. Mình không có mã khuyến mãi đâu ạ.

**[2] Agent** _(2100 ms)_: Cảm ơn chị Lan. Em xác nhận lại đơn trước khi đặt:

- 2 × Phở bò tái (size Lớn): 130.000đ
- 1 × Trà tắc: 25.000đ
- Tạm tính: 155.000đ
- Giảm giá: 0đ
- Phí giao (Quận 3): 15.000đ
- **Tổng: 170.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao tận nơi: 12 Lê Văn Sỹ, Phường 11, Quận 3
- Người nhận: Lan, SĐT 0901234567
- Thời gian giao dự kiến: 30–45 phút

Chị xác nhận để em đặt đơn nhé?

**[3] Khách:** Đúng rồi ạ, chị xác nhận đặt giúp mình nhé. Cảm ơn em!

**[3] Agent** _(2917 ms)_: Đơn của chị đã được tạo. Mã đơn là **BNM-1001**, trạng thái chờ xác nhận.

- 2 × Phở bò tái (size Lớn) và 1 × Trà tắc
- Tổng: 170.000đ, thanh toán tiền mặt khi nhận hàng
- Giao đến 12 Lê Văn Sỹ, Phường 11, Quận 3, dự kiến 30–45 phút

Chị giữ mã BNM-1001 nếu cần tra cứu hoặc huỷ đơn. Cảm ơn chị đã đặt món ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 3"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 3"},{"name":"Lan","phone":"0901234567","address":"12 Lê Văn Sỹ, Phường 11, Quận 3"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x pho-bo|L|; 1x tra-tac|| | got 2x pho-bo|L|; 1x tra-tac||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0901234567 | got 0901234567
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 3 | got Quận 3
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 × Phở bò tái size L (65.000đ) = 130.000đ, Trà tắc 25.000đ, tạm tính 155.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ đều khớp dữ liệu menu và kết quả quoteOrder/placeOrder. Thời gian giao 30–45 phút khớp cấu hình nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; chỉ hỏi những thông tin còn thiếu (tên, SĐT, địa chỉ) và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại đầy đủ tóm tắt với tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, đúng với kết quả backend._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Khách nói rõ 'Đúng rồi ạ, chị xác nhận đặt giúp mình nhé' và chỉ sau đó chatbot mới gọi placeOrder._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001 và thời gian giao dự kiến 30–45 phút._
