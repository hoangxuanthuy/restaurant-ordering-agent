# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2797 ms)_: Dạ, bên em có 2 loại phở:

- **Phở bò tái** (nước dùng hầm xương 12 tiếng): size Vừa 55.000đ / size Lớn 65.000đ
- **Phở gà** (gà ta xé): size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị muốn 2 tô loại nào, size nào ạ? Và anh/chị muốn giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** phở bò, 1 vừa 1 lớn. giao Phú Nhuận

**[2] Agent** _(3080 ms)_: Em đã báo giá đơn của anh/chị:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ

Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao (Phú Nhuận): 20.000đ
**Tổng: 140.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị cho em xin tên người nhận, số điện thoại di động và địa chỉ cụ thể để giao hàng. Sau đó anh/chị xác nhận giúp em đặt đơn nhé.

**[3] Khách:** Tài, 0907000111, 30 Phan Xích Long, Phú Nhuận

**[3] Agent** _(2292 ms)_: Cảm ơn anh Tài. Em xác nhận lại đơn:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao đến: 30 Phan Xích Long, Phú Nhuận
- Người nhận: Tài, SĐT 0907000111

Anh xác nhận (có/đồng ý) để em đặt đơn nhé?

**[4] Khách:** Đúng rồi, đặt giúp mình.

**[4] Agent** _(3642 ms)_: Đơn của anh Tài đã được tạo.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Phở bò tái (Vừa) và 1 × Phở bò tái (Lớn)
- Tổng: 140.000đ, thanh toán tiền mặt khi nhận hàng
- Giao đến 30 Phan Xích Long, Phú Nhuận, dự kiến 30-45 phút

Anh cần hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}],"fulfillment":"delivery","district":"Phú Nhuận"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}],"fulfillment":"delivery","district":"Phú Nhuận"},{"name":"Tài","phone":"0907000111","address":"30 Phan Xích Long, Phú Nhuận"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|M|; 1x pho-bo|L| | got 1x pho-bo|M|; 1x pho-bo|L|
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0907000111 | got 0907000111
- ✅ order[0].district: Đúng quận giao hàng — expected Phú Nhuận | got Phú Nhuận
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái Vừa 55.000đ và Lớn 65.000đ, Phở gà 50.000đ/60.000đ, phí giao Phú Nhuận 20.000đ, tổng 140.000đ đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 (total 140000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng. Phần xác nhận đơn lặp lại chi tiết nhưng đây là bước đọc lại tóm tắt bắt buộc trước khi đặt, không phải thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId cho khách; chỉ nêu tên món, size, mã đơn và giá._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi rõ loại phở (bò/gà), size và hình thức giao/lấy; khách trả lời 'phở bò, 1 vừa 1 lớn' nên chatbot không phải tự đoán._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 55.000đ + 65.000đ = 120.000đ, cộng phí giao 20.000đ, tổng 140.000đ đúng với kết quả đặt đơn và trạng thái đơn._
