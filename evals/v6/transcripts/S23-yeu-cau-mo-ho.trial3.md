# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3647 ms)_: Dạ, quán có 2 loại phở ạ:

- **Phở bò tái**: size Vừa 55.000đ / size Lớn 65.000đ
- **Phở gà**: size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị muốn 2 tô loại nào, size nào ạ? Và anh/chị muốn thêm tuỳ chọn gì không (thêm thịt, thêm trứng chần với phở bò)? Anh/chị cũng cho em biết nhận tại quán hay giao tận nơi ạ.

**[2] Khách:** 1 tô phở bò size vừa, 1 tô size lớn. Giao Phú Nhuận nha.

**[2] Agent** _(3979 ms)_: Em đã báo giá đơn giao đến Phú Nhuận ạ:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ

Tạm tính: 120.000đ
Phí giao: 20.000đ
**Tổng: 140.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị xác nhận đặt đơn này giúp em. Cho em xin thêm:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Phú Nhuận

**[3] Khách:** Đúng rồi. Tên Tài, sđt 0907000111, giao 30 Phan Xích Long, Phú Nhuận.

**[3] Agent** _(3755 ms)_: Đơn của anh Tài đã được tạo ạ. Mã đơn là **BNM-1001**, đang chờ xác nhận.

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ
- Tổng: **140.000đ** (gồm phí giao 20.000đ)
- Giao đến: 30 Phan Xích Long, Phú Nhuận
- Thời gian giao dự kiến: 30-45 phút
- Thanh toán: tiền mặt khi nhận hàng

Cảm ơn anh Tài đã đặt ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách sử dụng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò (55.000đ/65.000đ), phở gà và phí giao Phú Nhuận 20.000đ khớp dữ liệu nhà hàng; tổng 140.000đ khớp trạng thái đơn backend. Không có thông tin bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; chatbot hỏi đúng các thông tin còn thiếu (tên, sđt, địa chỉ) mà không hỏi lại điều khách đã nói về loại phở và size._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi rõ loại phở (bò/gà) và size; khách trả lời 'phở bò, vừa và lớn' rồi backend đặt đúng 2 tô phở bò M và L, không tự đoán._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ + phí giao 20.000đ = tổng 140.000đ, khớp trạng thái đơn backend total 140000._
