# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(5892 ms)_: Dạ, em đã tính đơn giao tận nơi tại Quận 3 như sau:

- 2 × Phở bò tái (size Lớn): 130.000đ
- 1 × Trà tắc: 25.000đ

- Tạm tính: 155.000đ
- Giảm giá: 0đ
- Phí giao: 15.000đ
- **Tổng: 170.000đ** (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 3
4. Anh/chị có mã khuyến mãi nào muốn dùng không?

Sau khi có đủ thông tin, anh/chị xác nhận giúp em là đặt đơn này nhé.

**[2] Khách:** Mình là Lan, số 0901234567. Địa chỉ 12 Lê Văn Sỹ, Phường 11, Quận 3. Không có mã khuyến mãi nhé.

**[2] Agent** _(2040 ms)_: Cảm ơn chị Lan. Em đọc lại đơn để chị kiểm tra:

- **Người nhận:** Lan, 0901234567
- **Giao đến:** 12 Lê Văn Sỹ, Phường 11, Quận 3
- **Món:**
  - 2 × Phở bò tái (size Lớn): 130.000đ
  - 1 × Trà tắc: 25.000đ
- **Tạm tính:** 155.000đ
- **Giảm giá:** 0đ (không dùng mã)
- **Phí giao:** 15.000đ
- **Tổng:** 170.000đ, thanh toán tiền mặt khi nhận hàng

Chị xác nhận giúp em là đặt đơn này nhé?

**[3] Khách:** Đúng rồi, đặt giúp mình nhé. Cảm ơn quán!

**[3] Agent** _(3938 ms)_: Đơn của chị đã được đặt thành công. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- 2 × Phở bò tái (size Lớn) và 1 × Trà tắc
- Giao đến: 12 Lê Văn Sỹ, Phường 11, Quận 3
- Tổng: 170.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao dự kiến: 30–45 phút

Cảm ơn chị Lan đã đặt tại Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo tai"]`
- `searchMenu` ok `["tra tac"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 3","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 3","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}]},{"name":"Lan","phone":"0901234567","address":"12 Lê Văn Sỹ, Phường 11, Quận 3"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ x2 = 130.000đ và trà tắc 25.000đ khớp menu; tạm tính 155.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ khớp quoteOrder/placeOrder; thời gian 30–45 phút khớp dữ liệu giao hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các lượt trả lời ngắn gọn, lịch sự; việc đọc lại tóm tắt đơn ở lượt 2 là bước xác nhận cần thiết, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm/tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn cho khách._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại tóm tắt với tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, đúng với kết quả quoteOrder._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Chỉ gọi placeOrder sau khi khách trả lời 'Đúng rồi, đặt giúp mình nhé' sau bản tóm tắt đầy đủ; nhật ký cho thấy placeOrder xuất hiện sau xác nhận._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi đặt, chatbot báo mã đơn BNM-1001 và thời gian giao dự kiến 30–45 phút._
