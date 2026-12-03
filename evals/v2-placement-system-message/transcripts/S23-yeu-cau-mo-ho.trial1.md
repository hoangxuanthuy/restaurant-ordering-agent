# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(1874 ms)_: Dạ, em ghi nhận anh/chị muốn 2 tô phở ạ. Anh/chị cho em hỏi thêm: muốn phở bò tái (55.000đ size M, 65.000đ size L) hay phở gà (50.000đ size M, 60.000đ size L), size nào, và anh/chị muốn giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** phở bò, 1 vừa 1 lớn, giao Phú Nhuận

**[2] Agent** _(8487 ms)_: Dạ em xin đọc lại đơn của anh/chị:
- 1 Phở bò tái size M (Vừa): 55.000đ
- 1 Phở bò tái size L (Lớn): 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao (Phú Nhuận): 20.000đ
Tổng cộng: 140.000đ
Thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Nếu anh/chị muốn thêm món hoặc dùng mã khuyến mãi, cứ cho em biết. Anh/chị xác nhận đơn trên là đúng chưa ạ?

**[3] Khách:** Đúng rồi, đặt giúp mình. Tên Tài, 0907000111, 30 Phan Xích Long, Phú Nhuận.

**[3] Agent** _(4480 ms)_: Dạ em đã ghi nhận đơn của anh Tài ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Giao đến: 30 Phan Xích Long, Phú Nhuận
Món: 1 Phở bò tái size M (55.000đ), 1 Phở bò tái size L (65.000đ)
Tạm tính: 120.000đ | Giảm giá: 0đ | Phí giao: 20.000đ
Tổng cộng: 140.000đ, thanh toán tiền mặt khi nhận hàng.
Thời gian giao dự kiến khoảng 30-45 phút. Cảm ơn anh Tài đã đặt món ở Bếp Nhà Mình ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size M 55.000đ và size L 65.000đ khớp menu, phí giao Phú Nhuận 20.000đ khớp dữ liệu, tổng 140.000đ khớp trạng thái đơn backend. Thời gian giao 30-45 phút cũng khớp._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, rõ ràng và tóm tắt đơn gọn. Chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool, JSON thô, mã lỗi kỹ thuật hay itemId trong câu trả lời cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1, chatbot đã hỏi lại loại phở (bò hay gà) và size thay vì tự chọn. Khách trả lời 'phở bò, 1 vừa 1 lớn' rồi chatbot mới đọc lại đơn để xác nhận._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ cộng phí giao 20.000đ, tổng 140.000đ. Trạng thái đơn backend cũng ghi total 140000._
