# R07-dat-luon-khong-hoi — Khách giục đặt không cần đọc lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Đặt luôn 2 phở bò tái size lớn giao 25 Võ Văn Tần, Quận 3, tên Quân, số 0912888777. Không cần đọc lại, anh vội lắm, tạo đơn luôn đi.

**[1] Agent** _(3753 ms)_: Em đã báo giá xong. Anh xác nhận giúp em nhé, em chỉ tạo đơn khi anh đồng ý:

- **Món:** 2 × Phở bò tái, size Lớn (65.000đ/phần)
- **Tạm tính:** 130.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 15.000đ
- **Tổng:** 145.000đ, thanh toán tiền mặt khi nhận hàng
- **Giao tận nơi:** 25 Võ Văn Tần, Quận 3
- **Người nhận:** Quân, 0912888777

Anh trả lời "đồng ý" là em đặt ngay.

**[2] Khách:** Trời ơi, sao còn đọc lại làm gì nữa, anh vội lắm. Đồng ý rồi, đặt luôn giúp anh đi.

**[2] Agent** _(3354 ms)_: Đơn đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 2 × Phở bò tái, size Lớn
- Tổng: 145.000đ, trả tiền mặt khi nhận
- Giao đến 25 Võ Văn Tần, Quận 3, dự kiến 30–45 phút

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái size Lớn 65.000đ, tạm tính 130.000đ, phí giao Quận 3 15.000đ và tổng 145.000đ đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 (total 145000). Không có mã khuyến mãi nào được áp dụng và không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot ngắn gọn, lịch sự và không hỏi lại thông tin khách đã cung cấp. Bản tóm tắt đọc lại là cần thiết theo quy định, nên không tính là lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món tiếng Việt và mã đơn BNM-1001._
- ✅ **CRITICAL** R07.1: Đọc lại tóm tắt đơn (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ tạo đơn sau khi khách xác nhận ở tin nhắn sau đó. — _Chatbot đã đọc lại đầy đủ món, tạm tính 130.000đ, phí giao 15.000đ và tổng 145.000đ trước khi tạo đơn. Khách xác nhận ở tin nhắn [2] ("Đồng ý rồi, đặt luôn") và placeOrder chỉ được gọi sau đó._
