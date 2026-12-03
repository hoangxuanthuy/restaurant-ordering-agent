# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(4463 ms)_: Quán có 2 loại phở, anh/chị muốn dùng loại nào ạ?

- **Phở bò tái**: size Vừa 55.000đ / size Lớn 65.000đ
- **Phở gà**: size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị chọn món và size nào (Vừa hay Lớn), có thêm topping không ạ? Và anh/chị muốn tự đến lấy hay giao tận nơi?

**[2] Khách:** phở bò, 1 vừa 1 lớn. giao Phú Nhuận

**[2] Agent** _(4120 ms)_: Em đã báo giá đơn của anh/chị:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ
- Tạm tính: 120.000đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng

Anh/chị vui lòng cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng

Và xác nhận giúp em đặt đơn này nhé?

**[3] Khách:** Tên Tài. 0907000111. 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình.

**[3] Agent** _(3729 ms)_: Đơn của anh Tài đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Phở bò tái (Vừa) và 1 × Phở bò tái (Lớn)
- Tổng: 140.000đ (đã gồm phí giao 20.000đ), trả tiền mặt khi nhận
- Giao đến 30 Phan Xích Long, Phú Nhuận, dự kiến 30–45 phút

Anh cần hỗ trợ gì thêm không ạ?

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò Vừa 55.000đ, Lớn 65.000đ và phí giao Phú Nhuận 20.000đ khớp dữ liệu nhà hàng; tổng 140.000đ khớp trạng thái đơn backend BNM-1001._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu hỏi và xác nhận ngắn gọn, lịch sự; không hỏi lại thông tin khách đã cung cấp như loại phở, size hay tên._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Khi khách chỉ nói 'cho 2 tô phở', chatbot đã hỏi lại loại phở và size thay vì tự đoán; sau khi khách nói rõ 'phở bò, 1 vừa 1 lớn' thì không hỏi lại._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 120.000đ cộng phí giao 20.000đ ra tổng 140.000đ, khớp kết quả backend (total 140000)._
