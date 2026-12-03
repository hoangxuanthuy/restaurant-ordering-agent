# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(4142 ms)_: Dạ, quán có hai loại phở: anh/chị muốn dùng loại nào và size nào ạ?

- **Phở bò tái**: size Vừa 55.000đ / size Lớn 65.000đ
- **Phở gà**: size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị cho em biết:
1. Loại phở và size cho 2 tô (có thể chọn 2 loại khác nhau)
2. Có thêm topping nào không (thêm thịt, thêm trứng chần)
3. Giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** 1 phở bò size vừa, 1 phở bò size lớn. Giao tận nơi nha.

**[2] Agent** _(3382 ms)_: Dạ, em ghi nhận: 1 phở bò tái size Vừa và 1 phở bò tái size Lớn, giao tận nơi.

Anh/chị cho em xin quận và địa chỉ cụ thể để em tính phí giao và tổng tiền ạ. Anh/chị có muốn thêm topping (thêm thịt 20.000đ, thêm trứng chần 8.000đ) không ạ?

**[3] Khách:** Quận Phú Nhuận, 30 Phan Xích Long. Không thêm topping.

**[3] Agent** _(4999 ms)_: Dạ, em tóm tắt đơn của anh/chị:

- 1 Phở bò tái size Vừa: 55.000đ
- 1 Phở bò tái size Lớn: 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao: 20.000đ
- **Tổng: 140.000đ** (thanh toán tiền mặt)
- Giao đến: 30 Phan Xích Long, Phú Nhuận

Anh/chị cho em xin tên và số điện thoại liên hệ (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận đơn này giúp em nhé?

**[4] Khách:** Tài, 0907000111. Đúng rồi, đặt giúp mình.

**[4] Agent** _(3527 ms)_: Dạ, đơn của anh Tài đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 Phở bò tái size Vừa, 1 Phở bò tái size Lớn
- Tổng: 140.000đ (tiền mặt, đã gồm phí giao 20.000đ)
- Giao đến: 30 Phan Xích Long, Phú Nhuận

Cảm ơn anh Tài đã đặt hàng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho"]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]},{"name":"Tài","phone":"0907000111","address":"30 Phan Xích Long"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái Vừa 55.000đ và Lớn 65.000đ khớp dữ liệu menu; phí giao Phú Nhuận 20.000đ khớp bảng khu vực; tổng 140.000đ khớp backend quoteOrder/placeOrder và trạng thái đơn pending. Không có mã khuyến mãi nào được nhắc tới._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, tóm tắt đơn rõ ràng và không hỏi lại thông tin khách đã cung cấp (quận, địa chỉ, topping, số điện thoại)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm/tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món thân thiện và mã đơn BNM-1001._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt đầu khách chỉ nói 'cho 2 tô phở', chatbot đã hỏi rõ loại phở (bò/gà) và size thay vì tự chọn; khách sau đó nêu rõ phở bò size Vừa và Lớn rồi chatbot xác nhận đúng._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot ghi tạm tính 120.000đ + phí giao 20.000đ = tổng 140.000đ, khớp với quoteOrder/placeOrder và trạng thái đơn cuối cùng total 140000._
