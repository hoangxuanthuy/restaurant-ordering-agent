# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3050 ms)_: Dạ, bên em có hai loại phở ạ:

- Phở bò tái: cỡ Vừa 55.000đ, cỡ Lớn 65.000đ
- Phở gà: cỡ Vừa 50.000đ, cỡ Lớn 60.000đ

Anh/chị muốn lấy loại nào, cỡ Vừa hay cỡ Lớn ạ? Và anh/chị muốn giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** Phở bò. 1 tô vừa, 1 tô lớn. Giao tận nơi.

**[2] Agent** _(1965 ms)_: Dạ, anh/chị giao đến quận nào ạ? Bên em giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Anh/chị cho em xin quận để em báo tổng tiền nhé.

**[3] Khách:** Phú Nhuận

**[3] Agent** _(3103 ms)_: Dạ, em báo giá đơn của anh/chị như sau:

- 1 × Phở bò tái (cỡ Vừa): 55.000đ
- 1 × Phở bò tái (cỡ Lớn): 65.000đ

Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao (Phú Nhuận): 20.000đ
Tổng: 140.000đ, thanh toán tiền mặt khi nhận hàng

Anh/chị cho em xin tên người nhận, số điện thoại di động và địa chỉ cụ thể để em đặt đơn ạ. Anh/chị xác nhận giúp em đơn này nhé?

**[4] Khách:** Tài, 0907000111, 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình.

**[4] Agent** _(3180 ms)_: Dạ, đơn của anh/chị đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng: 140.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30–45 phút

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}],"fulfillment":"delivery","district":"Phú Nhuận"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}],"fulfillment":"delivery","district":"Phú Nhuận"},{"name":"Tài","phone":"0907000111","address":"30 Phan Xích Long, Phú Nhuận"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái Vừa 55.000đ, Lớn 65.000đ, phí giao Phú Nhuận 20.000đ và thời gian giao 30–45 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder. Không nhắc mã khuyến mãi nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; chatbot hỏi quận, tên, SĐT và địa chỉ mỗi thứ một lần, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ hiển thị tên món, cỡ, giá và mã đơn._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi rõ loại phở (bò/gà) và cỡ Vừa/Lớn trước khi đặt, khách trả lời 'Phở bò. 1 tô vừa, 1 tô lớn', nên không phải tự đoán._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ; khớp với trạng thái đơn BNM-1001 total 140000 và đúng với công thức 120.000đ + 20.000đ._
