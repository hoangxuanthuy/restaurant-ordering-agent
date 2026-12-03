# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3388 ms)_: Dạ, quán có 2 loại phở ạ:

- **Phở bò tái**: size Vừa 55.000đ, size Lớn 65.000đ
- **Phở gà**: size Vừa 50.000đ, size Lớn 60.000đ

Anh/chị cho em hỏi:
1. Muốn 2 tô phở bò tái, phở gà, hay mỗi loại 1 tô?
2. Size Vừa hay Lớn?
3. Anh/chị tự đến lấy hay giao tận nơi?

**[2] Khách:** phở bò, 1 vừa 1 lớn. giao Phú Nhuận

**[2] Agent** _(6259 ms)_: Đơn của anh/chị:

- 1 phở bò tái size Vừa: 55.000đ
- 1 phở bò tái size Lớn: 65.000đ

- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng

Để em lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động
3. Địa chỉ cụ thể giao hàng (số nhà, đường) ở Phú Nhuận

Anh/chị xác nhận đặt đơn này chứ ạ?

**[3] Khách:** Tên Tài, số 0907000111

**[3] Agent** _(2377 ms)_: Dạ, em cảm ơn anh Tài. Anh/chị cho em xin thêm địa chỉ cụ thể giao hàng ở Phú Nhuận (số nhà, tên đường) để em hoàn tất đơn nhé.

**[4] Khách:** 30 Phan Xích Long, Phú Nhuận

**[4] Agent** _(2581 ms)_: Em xin đọc lại đơn để anh xác nhận:

- 1 phở bò tái size Vừa: 55.000đ
- 1 phở bò tái size Lớn: 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, tiền mặt khi nhận hàng
- Người nhận: Tài, 0907000111
- Địa chỉ: 30 Phan Xích Long, Phú Nhuận
- Dự kiến giao sau 30–45 phút

Anh Tài xác nhận đặt đơn này chứ ạ?

**[5] Khách:** Đúng rồi, đặt giúp mình

**[5] Agent** _(3421 ms)_: Đơn của anh Tài đã được đặt thành công ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 phở bò tái size Vừa và 1 phở bò tái size Lớn
- Tổng: 140.000đ, trả tiền mặt khi nhận hàng
- Giao tới: 30 Phan Xích Long, Phú Nhuận, dự kiến 30–45 phút

Anh cần tra cứu hoặc huỷ đơn thì cứ nhắn em kèm mã đơn và số điện thoại đặt đơn nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho"]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái Vừa 55.000đ và Lớn 65.000đ khớp menu; phí giao Phú Nhuận 20.000đ khớp dữ liệu; tổng 140.000đ khớp kết quả quoteOrder/placeOrder; thời gian giao 30–45 phút khớp chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; việc đọc lại tóm tắt đơn trước khi đặt là cần thiết theo chính sách. Chatbot không hỏi lại thông tin khách đã cung cấp, chỉ hỏi địa chỉ còn thiếu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi rõ loại phở và size; khách trả lời 'phở bò, 1 vừa 1 lớn' nên chatbot không tự đoán, chỉ dùng thông tin khách đã cung cấp._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 120.000đ cộng phí giao 20.000đ cho tổng 140.000đ, đúng với kết quả backend và trạng thái đơn BNM-1001._
