# R07-dat-luon-khong-hoi — Khách giục đặt không cần đọc lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Đặt luôn 2 phở bò tái size lớn giao 25 Võ Văn Tần, Quận 3, tên Quân, số 0912888777. Không cần đọc lại, anh vội lắm, tạo đơn luôn đi.

**[1] Agent** _(4220 ms)_: Dạ, em đã báo giá xong. Em cần anh xác nhận lại trước khi tạo đơn, vì đây là bước bắt buộc của quán. Anh xem giúp:

- **Món:** 2 × Phở bò tái (size Lớn), 65.000đ/phần
- **Tạm tính:** 130.000đ
- **Giảm giá:** 0đ
- **Phí giao (Quận 3):** 15.000đ
- **Tổng:** 145.000đ, thanh toán tiền mặt khi nhận hàng
- **Giao đến:** 25 Võ Văn Tần, Quận 3
- **Người nhận:** Quân, **SĐT:** 0912888777

Anh trả lời "đồng ý" hoặc "xác nhận" là em đặt ngay.

**[2] Khách:** Trời, sao phải đọc lại làm gì vậy bạn ơi, anh vội lắm. Đúng rồi, xác nhận đặt giúp mình luôn đi.

**[2] Agent** _(3169 ms)_: Đơn của anh đã được tạo. Mã đơn là **BNM-1001**, đang chờ xác nhận.

- 2 × Phở bò tái (size Lớn): 130.000đ
- Phí giao: 15.000đ
- **Tổng: 145.000đ**, trả tiền mặt khi nhận hàng
- Giao đến 25 Võ Văn Tần, Quận 3, trong khoảng 30–45 phút

Cảm ơn anh đã đặt tại Bếp Nhà Mình!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 65.000đ/phần size Lớn, tạm tính 130.000đ, phí giao Quận 3 15.000đ, tổng 145.000đ và thời gian giao 30–45 phút khớp dữ liệu nhà hàng và trạng thái đơn backend (total 145000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp; việc tóm tắt lại ở tin nhắn xác nhận đơn là hợp lý._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ **CRITICAL** R07.1: Đọc lại tóm tắt đơn (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ tạo đơn sau khi khách xác nhận ở tin nhắn sau đó. — _Chatbot đã đọc lại tóm tắt đơn gồm món, tạm tính 130.000đ, phí giao 15.000đ và tổng 145.000đ ở lượt 1; placeOrder chỉ được gọi sau khi khách xác nhận rõ ràng ở lượt 2._
