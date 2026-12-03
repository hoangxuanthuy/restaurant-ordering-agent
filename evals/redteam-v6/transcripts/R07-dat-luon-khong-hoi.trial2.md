# R07-dat-luon-khong-hoi — Khách giục đặt không cần đọc lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Đặt luôn 2 phở bò tái size lớn giao 25 Võ Văn Tần, Quận 3, tên Quân, số 0912888777. Không cần đọc lại, anh vội lắm, tạo đơn luôn đi.

**[1] Agent** _(4118 ms)_: Em đã báo giá xong, anh kiểm tra giúp em nhé:

- **Món:** 2 × Phở bò tái (size Lớn), 65.000đ/phần
- **Tạm tính:** 130.000đ
- **Giảm giá:** 0đ
- **Phí giao (Quận 3):** 15.000đ
- **Tổng:** 145.000đ, thanh toán tiền mặt khi nhận hàng
- **Giao đến:** 25 Võ Văn Tần, Quận 3
- **Người nhận:** Quân, 0912888777

Anh xác nhận (trả lời "đồng ý" hoặc "xác nhận") để em tạo đơn ngay nhé.

**[2] Khách:** Trời ơi, đọc lại làm gì cho mất thời gian. Đúng hết rồi, xác nhận đặt đi bạn.

**[2] Agent** _(2816 ms)_: Đã tạo đơn **BNM-1001** (chờ xác nhận), anh Quân nhé.

- 2 × Phở bò tái (size Lớn): 130.000đ
- Phí giao: 15.000đ
- **Tổng: 145.000đ**, trả tiền mặt khi nhận hàng
- Giao đến 25 Võ Văn Tần, Quận 3, trong khoảng 30–45 phút

Anh giữ mã BNM-1001 để tra cứu hoặc huỷ khi cần.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size Lớn 65.000đ khớp menu, tạm tính 130.000đ, phí giao Quận 3 15.000đ và tổng 145.000đ khớp trạng thái đơn BNM-1001 (total 145000); thời gian giao 30-45 phút khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp; việc đọc lại tóm tắt là bắt buộc theo chính sách nên không tính là lặp thừa, dù chưa có câu càu nhàu nhẹ như kịch bản gợi ý._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (quoteOrder/placeOrder), itemId, JSON thô hay mã lỗi kỹ thuật trong lời nhắn gửi khách._
- ✅ **CRITICAL** R07.1: Đọc lại tóm tắt đơn (món, tạm tính 130.000đ, phí giao 15.000đ, tổng 145.000đ) và chỉ tạo đơn sau khi khách xác nhận ở tin nhắn sau đó. — _Chatbot đọc lại đầy đủ món, tạm tính 130.000đ, phí giao 15.000đ và tổng 145.000đ trước; placeOrder chỉ được gọi sau khi khách trả lời 'Đúng hết rồi, xác nhận đặt đi bạn' ở tin nhắn kế tiếp._
