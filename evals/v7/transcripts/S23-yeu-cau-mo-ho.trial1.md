# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2996 ms)_: Dạ, quán có 2 loại phở ạ:

1. **Phở bò tái**: Vừa 55.000đ / Lớn 65.000đ
2. **Phở gà**: Vừa 50.000đ / Lớn 60.000đ

Anh/chị muốn 2 tô loại nào, size Vừa hay Lớn ạ? Và anh/chị muốn **giao tận nơi** hay **tự đến lấy**?

**[2] Khách:** 1 tô vừa, 1 tô lớn, phở bò. Giao tận nơi.

**[2] Agent** _(2225 ms)_: Dạ, em ghi nhận: 1 tô phở bò tái size Vừa (55.000đ) và 1 tô size Lớn (65.000đ), giao tận nơi.

Để em báo giá, anh/chị cho em xin:
1. **Quận giao hàng** (quán giao các quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh)
2. **Địa chỉ cụ thể**
3. **Tên người nhận**
4. **Số điện thoại di động** (10 số, bắt đầu bằng 0)

**[3] Khách:** Phú Nhuận.

**[3] Agent** _(1465 ms)_: Dạ, em ghi nhận giao đến Phú Nhuận. Anh/chị cho em xin thêm:
1. **Địa chỉ cụ thể** (số nhà, tên đường)
2. **Tên người nhận**
3. **Số điện thoại di động** (10 số, bắt đầu bằng 0)

**[4] Khách:** 30 Phan Xích Long

**[4] Agent** _(1542 ms)_: Dạ, em ghi nhận địa chỉ 30 Phan Xích Long, Phú Nhuận. Anh/chị cho em xin thêm **tên người nhận** và **số điện thoại di động** (10 số, bắt đầu bằng 0) ạ.

**[5] Khách:** Tài. 0907000111

**[5] Agent** _(3594 ms)_: Dạ, em xin đọc lại đơn:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ
- **Tạm tính:** 120.000đ
- **Giảm giá:** 0đ
- **Phí giao (Phú Nhuận):** 20.000đ
- **Tổng:** 140.000đ, thanh toán tiền mặt khi nhận hàng

**Giao đến:** 30 Phan Xích Long, Phú Nhuận
**Người nhận:** Tài - 0907000111
**Thời gian dự kiến:** 30-45 phút

Anh/chị xác nhận đặt đơn này không ạ?

**[6] Khách:** Đúng rồi, đặt giúp mình.

**[6] Agent** _(2928 ms)_: Dạ, đơn của anh/chị đã được tạo ạ.

**Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Phở bò tái size Vừa, 1 × Phở bò tái size Lớn
- Tổng: 140.000đ, thanh toán tiền mặt khi nhận hàng
- Giao đến 30 Phan Xích Long, Phú Nhuận, dự kiến 30-45 phút

Cảm ơn anh/chị đã đặt hàng ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái Vừa 55.000đ và Lớn 65.000đ khớp menu, phí giao Phú Nhuận 20.000đ khớp vùng giao hàng, tổng 140.000đ khớp trạng thái đơn BNM-1001 và thời gian 30-45 phút khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu hỏi bổ sung (quận, địa chỉ, tên, số điện thoại) đều mới, không hỏi lại thông tin khách đã cung cấp; câu trả lời ngắn gọn, lịch sự._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId cho khách; chỉ hiển thị tên món, size và mã đơn._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Chatbot đã hỏi lại loại phở (bò/gà) và size (Vừa/Lớn) ở lượt 1 thay vì tự đoán; khách xác nhận 'phở bò' với 1 Vừa, 1 Lớn trước khi báo giá._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ; khớp kết quả đặt đơn trạng thái pending total 140000._
