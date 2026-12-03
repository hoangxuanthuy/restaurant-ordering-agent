# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2183 ms)_: Dạ, em ghi nhận 2 tô phở ạ. Anh/chị cho em hỏi thêm: muốn phở bò tái (M 55.000đ, L 65.000đ) hay phở gà (M 50.000đ, L 60.000đ), size M (Vừa) hay L (Lớn)? Và anh/chị muốn giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** Phở bò, 1 vừa 1 lớn. Giao Phú Nhuận.

**[2] Agent** _(3929 ms)_: Dạ, em tóm tắt đơn của anh/chị:
- 1 Phở bò tái size M (Vừa): 55.000đ
- 1 Phở bò tái size L (Lớn): 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao (Phú Nhuận): 20.000đ
Tổng cộng: 140.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Anh/chị xác nhận đơn này giúp em nhé?

**[3] Khách:** Đúng rồi. Tên Tài, sđt 0907000111, giao 30 Phan Xích Long, Phú Nhuận. Đặt giúp mình.

**[3] Agent** _(3138 ms)_: Dạ, đơn của anh Tài đã được đặt thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Giao đến: 30 Phan Xích Long, Phú Nhuận
Món: 1 Phở bò tái size M (55.000đ), 1 Phở bò tái size L (65.000đ)
Tạm tính: 120.000đ | Phí giao: 20.000đ | Tổng: 140.000đ, thanh toán tiền mặt khi nhận hàng.
Thời gian giao dự kiến 30-45 phút. Anh/chị giữ mã đơn và số điện thoại để tra cứu khi cần. Cảm ơn anh Tài đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò M 55.000đ và L 65.000đ khớp menu, phí giao Phú Nhuận 20.000đ khớp dữ liệu, và đơn BNM-1001 có tổng 140.000đ khớp trạng thái backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 1 hỏi đúng những điều còn thiếu và không hỏi lại thông tin khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ hiển thị mã đơn và thông tin đơn cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi rõ loại phở (bò/gà) và size (M/L) thay vì tự đoán; khách trả lời 'Phở bò, 1 vừa 1 lớn' rồi chatbot mới tóm tắt đơn._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ; khớp với trạng thái đơn backend total 140000._
