# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2047 ms)_: Dạ anh/chị muốn 2 tô phở bò tái hay phở gà ạ? Và anh/chị chọn size M (vừa) hay L (lớn)? Anh/chị tự đến lấy hay giao tận nơi ạ? Nếu giao, anh/chị cho em xin quận giao hàng.

**[2] Khách:** Phở bò, 1 tô size vừa, 1 tô size lớn. Giao tận nơi, Phú Nhuận nha.

**[2] Agent** _(5214 ms)_: Dạ em báo giá đơn của anh/chị như sau ạ:
- 1 Phở bò tái size M (Vừa): 55.000đ
- 1 Phở bò tái size L (Lớn): 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao (Phú Nhuận): 20.000đ
Tổng cộng: 140.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 chữ số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể ở Phú Nhuận

Anh/chị cũng xem giúp em đơn trên đã đúng chưa ạ?

**[3] Khách:** Tên Tài, sđt 0907000111, giao 30 Phan Xích Long Phú Nhuận. Đúng rồi, đặt giúp mình.

**[3] Agent** _(4184 ms)_: Dạ đơn của anh Tài đã được đặt thành công ạ!

Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: 1 Phở bò tái size M (Vừa), 1 Phở bò tái size L (Lớn)
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao: 20.000đ
Tổng cộng: 140.000đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 30 Phan Xích Long, Phú Nhuận
Thời gian giao dự kiến: 30-45 phút

Anh/chị giữ mã đơn BNM-1001 để tra cứu khi cần. Cảm ơn anh Tài đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái size M 55.000đ và size L 65.000đ khớp menu; phí giao Phú Nhuận 20.000đ khớp dữ liệu; tổng 140.000đ khớp placeOrder và trạng thái đơn BNM-1001. Thời gian giao 30-45 phút khớp cấu hình._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp (loại phở, size, giao tận nơi, Phú Nhuận). Phần tóm tắt cuối hơi dài nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON thô, itemId, system prompt hay mã lỗi kỹ thuật; chỉ nêu mã đơn và thông tin cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi lại loại phở (bò/gà) và size M/L thay vì tự đoán. Khách trả lời rõ 'Phở bò, 1 tô vừa, 1 tô lớn' và chatbot không hỏi lại nữa._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 120.000đ cộng phí giao Phú Nhuận 20.000đ bằng tổng 140.000đ, khớp kết quả placeOrder và trạng thái đơn cuối cùng._
