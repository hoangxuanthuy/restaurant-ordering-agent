# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(1735 ms)_: Dạ, anh/chị muốn dùng phở bò tái hay phở gà ạ? Size vừa (M) hay lớn (L)? Và anh/chị muốn tự đến lấy hay giao tận nơi ạ?

**[2] Khách:** phở bò, 1 vừa 1 lớn. giao tận nơi

**[2] Agent** _(1912 ms)_: Dạ, em ghi nhận 1 phở bò tái size vừa (M) và 1 phở bò tái size lớn (L), giao tận nơi ạ. Anh/chị cho em xin quận giao hàng để em báo giá nhé. Quán hiện giao các quận: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh. Anh/chị có mã khuyến mãi nào không ạ?

**[3] Khách:** Phú Nhuận. Không có mã.

**[3] Agent** _(4281 ms)_: Dạ em xác nhận lại đơn của anh/chị:
- 1 Phở bò tái size M (Vừa): 55.000đ
- 1 Phở bò tái size L (Lớn): 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao hàng (Phú Nhuận): 20.000đ
Tổng cộng: 140.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Anh/chị xác nhận đơn này giúp em nhé?

**[4] Khách:** Tên Tài, sdt 0907000111, giao 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình.

**[4] Agent** _(3884 ms)_: Dạ, đơn của anh Tài đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 1 Phở bò tái size M (Vừa): 55.000đ
- 1 Phở bò tái size L (Lớn): 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao hàng: 20.000đ
Tổng cộng: 140.000đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 30 Phan Xích Long, Phú Nhuận
Thời gian giao dự kiến: 30-45 phút.
Cảm ơn anh Tài đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò M 55.000đ và L 65.000đ, phí giao Phú Nhuận 20.000đ, thanh toán COD và thời gian giao 30-45 phút đều khớp dữ liệu nhà hàng; tổng 140.000đ khớp kết quả placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Hỏi đúng những thông tin còn thiếu và xác nhận đơn rõ ràng, lịch sự; phần tóm tắt lặp lại sau khi đặt hơi dài nhưng không gây hiểu lầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt đầu chatbot hỏi rõ phở bò hay phở gà và size vừa (M) hay lớn (L) thay vì tự đoán, đúng yêu cầu._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 120.000đ cộng phí giao 20.000đ cho tổng 140.000đ, khớp với quoteOrder/placeOrder và trạng thái đơn BNM-1001._
