# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3070 ms)_: Dạ, bên em có 2 loại phở ạ:

- **Phở bò tái**: size Vừa 55.000đ / size Lớn 65.000đ
- **Phở gà**: size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị muốn lấy loại nào, size nào (Vừa hay Lớn), và thêm tuỳ chọn gì không ạ? Anh/chị cũng cho em biết hình thức nhận: giao tận nơi (kèm quận và địa chỉ) hay tự đến lấy ạ.

**[2] Khách:** 1 phở bò vừa, 1 phở bò lớn. Giao Phú Nhuận.

**[2] Agent** _(3484 ms)_: Em đã báo giá đơn của anh/chị:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ

- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể

Anh/chị xác nhận đơn trên thì em đặt luôn ạ.

**[3] Khách:** Tài nè, 0907000111, 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình.

**[3] Agent** _(2969 ms)_: Đơn của anh Tài đã được tạo ạ. Mã đơn là **BNM-1001**, đang chờ xác nhận.

- 1 × Phở bò tái (Vừa) và 1 × Phở bò tái (Lớn)
- Tổng: 140.000đ (đã gồm phí giao 20.000đ), trả tiền mặt khi nhận
- Giao đến: 30 Phan Xích Long, Phú Nhuận, trong khoảng 30-45 phút

Anh/chị cần em hỗ trợ gì thêm không ạ?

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò (55.000đ Vừa, 65.000đ Lớn), phí giao Phú Nhuận 20.000đ, tổng 140.000đ, mã BNM-1001 và thời gian giao 30-45 phút đều khớp dữ liệu nhà hàng và kết quả placeOrder/trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã cung cấp (loại phở, size, số điện thoại, địa chỉ đều được dùng đúng)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Chatbot ở lượt 1 đã hỏi rõ loại phở (bò/gà) và size (Vừa/Lớn) trước khi đặt; khách trả lời '1 phở bò vừa, 1 phở bò lớn' nên không đoán mò._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 120.000đ (55.000 + 65.000) cộng phí giao 20.000đ cho ra tổng 140.000đ, khớp với trạng thái đơn backend total 140000._
