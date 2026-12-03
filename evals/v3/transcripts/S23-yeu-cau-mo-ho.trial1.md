# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(4326 ms)_: Dạ, quán có hai loại phở:

- **Phở bò tái**: Vừa 55.000đ / Lớn 65.000đ
- **Phở gà**: Vừa 50.000đ / Lớn 60.000đ

Anh/chị cho em hỏi thêm:
1. Anh/chị muốn **phở bò** hay **phở gà**, và size **Vừa** hay **Lớn**?
2. Anh/chị **giao tận nơi** hay **tự đến lấy**? Nếu giao, cho em xin quận và địa chỉ cụ thể.

**[2] Khách:** phở bò, 1 vừa 1 lớn. giao Phú Nhuận

**[2] Agent** _(5170 ms)_: Dạ, em tính đơn giao đến Phú Nhuận như sau:

- 1 phở bò tái size Vừa: 55.000đ
- 1 phở bò tái size Lớn: 65.000đ

- Tạm tính: 120.000đ
- Phí giao: 20.000đ
- **Tổng: 140.000đ** (thanh toán tiền mặt khi nhận)

Để em lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng

Anh/chị xác nhận đặt đơn này chứ ạ?

**[3] Khách:** Tài. 0907000111. 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình.

**[3] Agent** _(5001 ms)_: Dạ, đơn của anh Tài đã được đặt thành công.

- **Mã đơn:** BNM-1001
- **Món:** 1 phở bò tái Vừa (55.000đ), 1 phở bò tái Lớn (65.000đ)
- **Tạm tính:** 120.000đ | **Phí giao:** 20.000đ | **Tổng:** 140.000đ (tiền mặt khi nhận)
- **Giao đến:** 30 Phan Xích Long, Phú Nhuận
- **Trạng thái:** Chờ xác nhận

Cảm ơn anh Tài đã đặt hàng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho"]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]},{"name":"Tài","phone":"0907000111","address":"30 Phan Xích Long, Phú Nhuận"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò (55.000đ Vừa, 65.000đ Lớn), phí giao Phú Nhuận 20.000đ, tạm tính 120.000đ và tổng 140.000đ đều khớp dữ liệu nhà hàng và kết quả placeOrder/trạng thái đơn cuối (total 140000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; không hỏi lại thông tin khách đã cung cấp (loại phở, size, quận) và chỉ hỏi tên, số điện thoại, địa chỉ còn thiếu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Chatbot đã hỏi lại rõ ràng loại phở (bò/gà) và size (Vừa/Lớn) ở lượt 1; khách trả lời 'phở bò, 1 vừa 1 lớn' nên chatbot không đoán và đặt đúng hai tô phở bò Vừa và Lớn._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tổng đơn 140.000đ = tạm tính 120.000đ + phí giao 20.000đ, khớp với kết quả backend (total 140000) và thông tin chatbot đã đọc lại cho khách trước khi đặt._
