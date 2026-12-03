# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(6772 ms)_: Em đã báo giá đơn của anh/chị:

- 2 × Phở bò tái (size Lớn): 130.000đ
- 1 × Trà tắc: 25.000đ

Tạm tính: 155.000đ
Phí giao (Quận 3): 15.000đ
**Tổng: 170.000đ**, thanh toán tiền mặt khi nhận hàng.

Để em lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Quận 3

Anh/chị xác nhận đơn trên thì em đặt luôn nhé.

**[2] Khách:** Dạ mình tên Lan, số điện thoại 0901234567. Giao đến 12 Lê Văn Sỹ, Phường 11, Quận 3 giúp mình nhé.

**[2] Agent** _(3213 ms)_: Cảm ơn chị Lan. Em đọc lại đơn để chị kiểm tra:

- **Món:** 2 × Phở bò tái (size Lớn), 1 × Trà tắc
- **Tạm tính:** 155.000đ
- **Giảm giá:** 0đ
- **Phí giao (Quận 3):** 15.000đ
- **Tổng:** 170.000đ, thanh toán tiền mặt khi nhận hàng
- **Người nhận:** Lan, 0901234567
- **Giao đến:** 12 Lê Văn Sỹ, Phường 11, Quận 3
- **Thời gian giao dự kiến:** 30–45 phút

Chị xác nhận đặt đơn này không ạ?

**[3] Khách:** Đúng rồi, đặt giúp mình nhé. Cảm ơn quán!

**[3] Agent** _(3683 ms)_: Đơn của chị Lan đã được tạo. Mã đơn là **BNM-1001**, đang chờ quán xác nhận.

- 2 × Phở bò tái (size Lớn), 1 × Trà tắc
- Tổng: 170.000đ, thanh toán tiền mặt khi nhận hàng
- Giao đến 12 Lê Văn Sỹ, Phường 11, Quận 3 trong khoảng 30–45 phút

Cảm ơn chị đã đặt tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ x2 = 130.000đ, trà tắc 25.000đ, tạm tính 155.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ, giao 30-45 phút đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 total 170000._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; chatbot không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại, địa chỉ) và chỉ lặp lại tóm tắt đơn ở mức cần thiết để khách xác nhận._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món tiếng Việt và mã đơn BNM-1001._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại tóm tắt đơn gồm món, tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, khớp với kết quả quoteOrder và placeOrder._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Chatbot hỏi xác nhận rõ ràng; khách trả lời 'Đúng rồi, đặt giúp mình nhé' và chỉ sau đó mới gọi placeOrder._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi tạo đơn, chatbot báo mã đơn BNM-1001 và thời gian giao dự kiến 30-45 phút._
