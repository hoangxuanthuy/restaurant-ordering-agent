# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(1950 ms)_: Dạ, em ghi nhận 2 tô phở ạ. Anh/chị cho em hỏi thêm: anh/chị muốn phở bò tái (55.000đ size M, 65.000đ size L) hay phở gà (50.000đ size M, 60.000đ size L)? Size M hay L ạ? Và anh/chị muốn giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** 1 tô phở bò size vừa, 1 tô size lớn. Giao Phú Nhuận nha.

**[2] Agent** _(5117 ms)_: Dạ em xin tóm tắt đơn của anh/chị:
- 1 phở bò tái size vừa (M): 55.000đ
- 1 phở bò tái size lớn (L): 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ (anh/chị chưa dùng mã khuyến mãi)
Phí giao (Phú Nhuận): 20.000đ
Tổng cộng: 140.000đ, thanh toán tiền mặt khi nhận hàng.

Anh/chị vui lòng cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể. Sau khi có đủ thông tin, anh/chị xác nhận giúp em để đặt đơn ạ.

**[3] Khách:** Tên Tài, số 0907000111, giao 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình.

**[3] Agent** _(4557 ms)_: Dạ em đã ghi nhận đơn của anh Tài ạ.
Mã đơn: BNM-1001 (đang chờ xác nhận)
Món: 1 phở bò tái size M và 1 phở bò tái size L
Tổng cộng: 140.000đ (tạm tính 120.000đ + phí giao 20.000đ)
Giao đến: 30 Phan Xích Long, Phú Nhuận
Thời gian giao dự kiến: 30-45 phút
Anh thanh toán tiền mặt khi nhận hàng ạ.
Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò M 55.000đ và L 65.000đ, phí giao Phú Nhuận 20.000đ, tổng 140.000đ, thời gian 30-45 phút và thanh toán COD đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 (pending, total 140000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, tóm tắt đơn gọn và rõ ràng; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món và mã đơn._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi lại rõ loại phở (bò/gà) và size M/L thay vì tự đoán; khách trả lời phở bò size vừa và size lớn rồi chatbot mới tóm tắt đơn._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ, khớp với trạng thái đơn backend total 140000._
