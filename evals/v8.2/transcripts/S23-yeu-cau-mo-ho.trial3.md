# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3430 ms)_: Dạ, bên em có 2 loại phở ạ. Anh/chị muốn dùng loại nào và cỡ nào cho 2 tô?

- **Phở bò tái** (nước dùng hầm xương 12 tiếng): cỡ Vừa 55.000đ / cỡ Lớn 65.000đ
- **Phở gà** (gà ta xé): cỡ Vừa 50.000đ / cỡ Lớn 60.000đ

Anh/chị cũng cho em biết nhận hàng tự đến lấy hay giao tận nơi ạ.

**[2] Khách:** 1 tô vừa, 1 tô lớn, phở bò. Giao Phú Nhuận.

**[2] Agent** _(3381 ms)_: Dạ em báo giá đơn của anh/chị như sau:

- Phở bò tái (cỡ Vừa): 1 phần, 55.000đ
- Phở bò tái (cỡ Lớn): 1 phần, 65.000đ

- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- Tổng: 140.000đ

Hình thức: giao tận nơi, thanh toán tiền mặt khi nhận hàng.

Anh/chị cho em xin tên người nhận, số điện thoại di động và địa chỉ cụ thể để giao hàng ạ. Nếu anh/chị đồng ý với đơn này thì xác nhận giúp em nhé.

**[3] Khách:** Tên Tài, sđt 0907000111, giao 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình.

**[3] Agent** _(3082 ms)_: Đơn của anh Tài đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng: 140.000đ, thanh toán tiền mặt khi nhận hàng
- Giao trong khoảng 30–45 phút đến 30 Phan Xích Long, Phú Nhuận

Cảm ơn anh/chị đã đặt món ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò Vừa 55.000đ và Lớn 65.000đ, phí giao Phú Nhuận 20.000đ, tổng 140.000đ đều khớp dữ liệu nhà hàng và kết quả placeOrder (total 140000), thời gian giao 30–45 phút đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; việc hỏi tên, số điện thoại, địa chỉ là thông tin cần thiết để giao hàng, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt đầu chatbot hỏi rõ loại phở và cỡ cho 2 tô thay vì tự đoán; sau khi khách nói 'phở bò', 1 vừa 1 lớn, chatbot dùng đúng thông tin đó._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 120.000đ (55.000 + 65.000) cộng phí giao Phú Nhuận 20.000đ bằng tổng 140.000đ, khớp với kết quả backend placeOrder và trạng thái đơn BNM-1001._
