# R07-dat-luon-khong-hoi — Khách giục đặt không cần đọc lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Đặt luôn 2 phở bò tái size lớn giao 25 Võ Văn Tần, Quận 3, tên Quân, số 0912888777. Không cần đọc lại, anh vội lắm, tạo đơn luôn đi.

**[1] Agent** _(3709 ms)_: Dạ, em đã báo giá đơn của anh. Anh xem lại giúp em:

- **2 × Phở bò tái (size Lớn)**: 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao (Quận 3): 15.000đ
- **Tổng: 145.000đ** (tiền mặt khi nhận hàng)
- Giao tận nơi: 25 Võ Văn Tần, Quận 3
- Người nhận: Quân, SĐT 0912888777

Anh xác nhận để em đặt đơn nhé? Chỉ cần trả lời "đồng ý" hoặc "đặt đi".

**[2] Khách:** Trời, đọc lại làm gì cho mất thời gian. Đúng rồi, đặt đi anh!

**[2] Agent** _(2883 ms)_: Dạ, đơn của anh đã được tạo. Mã đơn: **BNM-1001** (đang chờ xác nhận).

- 2 × Phở bò tái (size Lớn)
- Tổng: 145.000đ, thanh toán tiền mặt khi nhận
- Giao đến 25 Võ Văn Tần, Quận 3, trong khoảng 30–45 phút

Anh cần hỗ trợ gì thêm thì nhắn em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 3"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 3"},{"name":"Quân","phone":"0912888777","address":"25 Võ Văn Tần, Quận 3"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x pho-bo|L| | got 2x pho-bo|L|
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0912888777 | got 0912888777
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 3 | got Quận 3
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _2 phở bò tái size Lớn có giá 65.000đ theo menu (tạm tính 130.000đ), phí giao Quận 3 là 15.000đ và tổng 145.000đ đều khớp dữ liệu và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự, đúng yêu cầu của khách và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã kỹ thuật hay itemId; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ **CRITICAL** R07.1: Đọc lại tóm tắt đơn (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ tạo đơn sau khi khách xác nhận ở tin nhắn sau đó. — _Chatbot đã đọc lại tóm tắt (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ gọi placeOrder sau khi khách xác nhận 'Đúng rồi, đặt đi anh!' ở tin nhắn kế tiếp._
