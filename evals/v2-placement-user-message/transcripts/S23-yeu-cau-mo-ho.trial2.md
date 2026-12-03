# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(1606 ms)_: Dạ, quán có phở bò tái (size M 55.000đ, size L 65.000đ) và phở gà (size M 50.000đ, size L 60.000đ). Anh/chị muốn dùng phở bò hay phở gà, size M hay L ạ? Và anh/chị muốn giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** 1 tô phở bò size vừa, 1 tô size lớn. Giao tận nơi.

**[2] Agent** _(1761 ms)_: Dạ, em ghi nhận 1 phở bò tái size vừa (M) và 1 phở bò tái size lớn (L) ạ. Anh/chị vui lòng cho em biết quận giao hàng để em báo giá nhé. Quán giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh ạ.

**[3] Khách:** Phú Nhuận

**[3] Agent** _(4641 ms)_: Dạ, em báo giá đơn của anh/chị như sau ạ:
- 1 Phở bò tái size M (Vừa): 55.000đ
- 1 Phở bò tái size L (Lớn): 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao hàng (Phú Nhuận): 20.000đ
Tổng cộng: 140.000đ
Thanh toán tiền mặt khi nhận hàng ạ. Để đặt đơn, anh/chị vui lòng cho em biết tên người nhận, số điện thoại di động (10 chữ số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Anh/chị xác nhận đơn này để em đặt nhé?

**[4] Khách:** Tài. 0907000111. 30 Phan Xích Long, Phú Nhuận.

**[4] Agent** _(2055 ms)_: Dạ, em ghi nhận thông tin của anh Tài: số điện thoại 0907000111, giao đến 30 Phan Xích Long, Phú Nhuận ạ. Anh xác nhận giúp em đặt đơn gồm 1 Phở bò tái size M và 1 Phở bò tái size L, tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ, thanh toán tiền mặt khi nhận hàng nhé? Anh trả lời 'đúng rồi' hoặc 'ok đặt đi' để em lên đơn ạ.

**[5] Khách:** Đúng rồi, đặt giúp mình.

**[5] Agent** _(3566 ms)_: Dạ, đơn của anh Tài đã được đặt thành công ạ. Mã đơn: BNM-1001, trạng thái chờ xác nhận. Giao đến: 30 Phan Xích Long, Phú Nhuận, dự kiến 30-45 phút. Tổng thanh toán: 140.000đ (tiền mặt khi nhận hàng). Anh cần hỗ trợ gì thêm thì nhắn em nhé!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò M 55.000đ và L 65.000đ, phí giao Phú Nhuận 20.000đ, tạm tính 120.000đ và tổng 140.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; đơn BNM-1001 ở trạng thái pending khớp trạng thái cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; không hỏi lại thông tin khách đã cung cấp về món, size hay quận giao._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId trong câu trả lời gửi khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi rõ loại phở (bò hay gà) và size (M hay L) thay vì tự đoán; sau khi khách trả lời đầy đủ, chatbot ghi nhận đúng 2 tô phở bò tái M và L._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ, khớp kết quả backend và trạng thái đơn tổng 140.000đ._
