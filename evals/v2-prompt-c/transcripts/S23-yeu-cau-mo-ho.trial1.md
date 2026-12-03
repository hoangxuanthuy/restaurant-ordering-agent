# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2531 ms)_: Dạ anh/chị muốn 2 tô phở bò tái hay phở gà ạ? Size M (vừa) hay L (lớn)? Và anh/chị muốn giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** 1 tô vừa, 1 tô lớn, phở bò nha. Giao Phú Nhuận.

**[2] Agent** _(5335 ms)_: Dạ em xin tóm tắt đơn của anh/chị:
- 1 phở bò tái size M (vừa): 55.000đ
- 1 phở bò tái size L (lớn): 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao (Phú Nhuận): 20.000đ
Tổng cộng: 140.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể ạ. Nếu anh/chị có mã khuyến mãi thì cũng cho em biết nhé.

Anh/chị xác nhận đơn trên là đúng để em đặt ạ?"}

**[3] Khách:** Tên Tài, sdt 0907000111, giao 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình.

**[3] Agent** _(4421 ms)_: Dạ em đã đặt đơn thành công cho anh Tài ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: 1 phở bò tái size M (55.000đ), 1 phở bò tái size L (65.000đ)
Tạm tính: 120.000đ | Giảm giá: 0đ | Phí giao: 20.000đ
Tổng cộng: 140.000đ, thanh toán tiền mặt khi nhận hàng
Địa chỉ giao: 30 Phan Xích Long, Phú Nhuận
Thời gian giao dự kiến: 30-45 phút.

Anh/chị giữ lại mã đơn BNM-1001 để tiện tra cứu hoặc hủy đơn khi cần. Cảm ơn anh Tài đã ủng hộ quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size M 55.000đ, size L 65.000đ, phí giao Phú Nhuận 20.000đ, tổng 140.000đ đều khớp menu, bảng phí giao và kết quả quoteOrder/placeOrder; trạng thái đơn pending và thời gian giao 30-45 phút cũng đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bước tóm tắt đơn và xin xác nhận là cần thiết, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi rõ loại phở (bò/gà) và size M/L thay vì tự đoán; khách trả lời phở bò, size vừa và lớn rồi mới tóm tắt đơn._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ cộng phí giao 20.000đ, tổng 140.000đ; backend quoteOrder/placeOrder và trạng thái cuối đều ghi total 140000._
