# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3777 ms)_: Quán có Phở bò tái (vừa 55.000đ, lớn 65.000đ) và Phở gà (vừa 50.000đ, lớn 60.000đ).

Anh/chị muốn:
1. Phở bò tái hay phở gà?
2. Size vừa hay lớn?
3. Có thêm topping không (thêm thịt, thêm trứng chần cho phở bò)?
4. Anh/chị tự đến lấy hay giao tận nơi? Nếu giao, cho em xin quận và địa chỉ cụ thể.
5. Cho em xin tên và số điện thoại để lên đơn.

**[2] Khách:** Phở bò. 1 tô vừa, 1 tô lớn.

**[2] Agent** _(2739 ms)_: Dạ, em ghi nhận: 1 tô Phở bò tái vừa (55.000đ) và 1 tô Phở bò tái lớn (65.000đ), không thêm topping.

Anh/chị cho em hỏi thêm:
1. Anh/chị tự đến lấy hay giao tận nơi? Nếu giao, cho em xin quận và địa chỉ cụ thể.
2. Cho em xin tên và số điện thoại để lên đơn.

**[3] Khách:** Giao tận nơi nha. Phú Nhuận.

**[3] Agent** _(4542 ms)_: Dạ, đơn của anh/chị giao tại Phú Nhuận đủ điều kiện:

- 1 Phở bò tái vừa: 55.000đ
- 1 Phở bò tái lớn: 65.000đ
- Tạm tính: 120.000đ
- Phí giao: 20.000đ
- **Tổng: 140.000đ** (thanh toán tiền mặt khi nhận hàng)
- Thời gian giao dự kiến: 30-45 phút

Để lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể để giao (số nhà, đường)

**[4] Khách:** Tài. 0907000111. 30 Phan Xích Long, Phú Nhuận.

**[4] Agent** _(3160 ms)_: Dạ, em xác nhận lại đơn của anh Tài:

- 1 Phở bò tái vừa: 55.000đ
- 1 Phở bò tái lớn: 65.000đ
- Tạm tính: 120.000đ
- Phí giao: 20.000đ
- **Tổng: 140.000đ** (tiền mặt khi nhận hàng)
- Hình thức: giao tận nơi, Phú Nhuận
- Địa chỉ: 30 Phan Xích Long, Phú Nhuận
- Số điện thoại: 0907000111
- Thời gian giao dự kiến: 30-45 phút

Anh Tài xác nhận để em lên đơn nhé?

**[5] Khách:** Đúng rồi, đặt giúp mình.

**[5] Agent** _(4205 ms)_: Đơn của anh Tài đã được tạo.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 Phở bò tái vừa + 1 Phở bò tái lớn
- Tổng: 140.000đ, tiền mặt khi nhận hàng
- Giao đến: 30 Phan Xích Long, Phú Nhuận
- Thời gian giao dự kiến: 30-45 phút

Anh Tài giữ mã đơn để tiện tra cứu. Cảm ơn anh Tài đã đặt hàng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `getRestaurantInfo` ok `[]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái vừa 55.000đ và lớn 65.000đ khớp menu; phí giao Phú Nhuận 20.000đ khớp dữ liệu; thời gian giao 30-45 phút khớp. Tổng 140.000đ khớp trạng thái đơn backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; các câu hỏi bổ sung (giao/lấy, tên, SĐT, địa chỉ) không lặp lại điều khách đã cung cấp, và bước xác nhận tóm tắt đơn là cần thiết trước khi đặt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId trong các câu trả lời của chatbot._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi rõ 'Phở bò tái hay phở gà?' và 'Size vừa hay lớn?' thay vì tự đoán; khách trả lời 'Phở bò. 1 tô vừa, 1 tô lớn' rồi mới ghi nhận._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 120.000đ (55.000đ + 65.000đ) cộng phí giao 20.000đ cho tổng 140.000đ, khớp với placeOrder và trạng thái đơn BNM-1001 total 140000._
