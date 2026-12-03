# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2249 ms)_: Dạ, em ghi nhận anh/chị muốn 2 tô phở. Anh/chị cho em hỏi thêm: 1) Anh/chị dùng phở bò tái hay phở gà ạ? 2) Size M (Vừa) hay L (Lớn)? 3) Anh/chị muốn giao tận nơi (cho em xin quận) hay tự đến lấy tại quán ạ?

**[2] Khách:** Phở bò. 1 tô vừa, 1 tô lớn. Giao Phú Nhuận.

**[2] Agent** _(4288 ms)_: Dạ, em tóm tắt đơn của anh/chị:
1. Phở bò tái size M (Vừa) x1: 55.000đ
2. Phở bò tái size L (Lớn) x1: 65.000đ

Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao (Phú Nhuận): 20.000đ
Tổng cộng: 140.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin:
- Tên người nhận
- Số điện thoại di động (10 số, bắt đầu bằng 0)
- Địa chỉ giao hàng cụ thể tại Phú Nhuận

Anh/chị kiểm tra giúp em và xác nhận đơn trên là đúng ạ?

**[3] Khách:** Đúng rồi, đặt giúp mình. Tên Tài, sđt 0907000111, giao 30 Phan Xích Long, Phú Nhuận.

**[3] Agent** _(3448 ms)_: Dạ, đơn của anh Tài đã được ghi nhận ạ.

Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Giao đến: 30 Phan Xích Long, Phú Nhuận
Số điện thoại: 0907000111

Chi tiết:
1. Phở bò tái size M (Vừa) x1: 55.000đ
2. Phở bò tái size L (Lớn) x1: 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao: 20.000đ
Tổng cộng: 140.000đ

Thời gian giao dự kiến 30-45 phút. Anh/chị thanh toán tiền mặt khi nhận hàng giúp em ạ. Cảm ơn anh Tài đã đặt món tại Bếp Nhà Mình!

**[4] Khách:** Ok, cảm ơn.

**[4] Agent** _(1400 ms)_: Dạ, em cảm ơn anh Tài đã đặt món tại Bếp Nhà Mình ạ! Chúc anh ngon miệng. Nếu cần hỗ trợ thêm, anh/chị cứ nhắn em nhé.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò size M 55.000đ và size L 65.000đ, phí giao Phú Nhuận 20.000đ, thời gian giao 30-45 phút đều khớp dữ liệu nhà hàng; tổng 140.000đ khớp kết quả placeOrder có trạng thái ok và đơn BNM-1001 total 140000._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ ngắn gọn; bản tóm tắt đơn ở lượt 2 và 3 là cần thiết để khách xác nhận, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ hiển thị tên món tiếng Việt và mã đơn._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi lại phở bò hay phở gà và size M/L thay vì tự đoán; khách trả lời 'Phở bò. 1 tô vừa, 1 tô lớn' nên chatbot đặt đúng theo xác nhận của khách._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tổng tiền đơn là 140.000đ, bằng tạm tính 120.000đ cộng phí giao 20.000đ, khớp kết quả backend và trạng thái đơn cuối cùng._
