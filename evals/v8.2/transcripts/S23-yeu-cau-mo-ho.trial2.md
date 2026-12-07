# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3099 ms)_: Dạ, bên em có 2 loại phở ạ:

- **Phở bò tái**: cỡ Vừa 55.000đ / cỡ Lớn 65.000đ
- **Phở gà**: cỡ Vừa 50.000đ / cỡ Lớn 60.000đ

Anh/chị muốn dùng loại nào, cỡ Vừa hay cỡ Lớn ạ? Và anh/chị muốn tự đến lấy hay giao tận nơi ạ?

**[2] Khách:** phở bò, 1 vừa 1 lớn. giao tận nơi

**[2] Agent** _(1823 ms)_: Dạ, em ghi nhận: 1 phở bò tái cỡ Vừa và 1 phở bò tái cỡ Lớn, giao tận nơi. Anh/chị cho em xin quận giao hàng để em tính tổng tiền ạ.

**[3] Khách:** Phú Nhuận

**[3] Agent** _(3078 ms)_: Dạ, em báo giá đơn giao tận nơi ở Phú Nhuận như sau:

- Phở bò tái cỡ Vừa: 55.000đ
- Phở bò tái cỡ Lớn: 65.000đ

Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao: 20.000đ
Tổng: 140.000đ

Để đặt đơn, anh/chị cho em xin tên người nhận, số di động và địa chỉ cụ thể ạ. Thanh toán bằng tiền mặt khi nhận hàng.

**[4] Khách:** Tên Tài, 0907000111, 30 Phan Xích Long, Phú Nhuận

**[4] Agent** _(2411 ms)_: Dạ, em đọc lại đơn để anh/chị kiểm tra:

- Phở bò tái cỡ Vừa x1: 55.000đ
- Phở bò tái cỡ Lớn x1: 65.000đ

Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao: 20.000đ
Tổng: 140.000đ

Giao tận nơi: 30 Phan Xích Long, Phú Nhuận
Người nhận: Tài, 0907000111
Thanh toán: tiền mặt khi nhận hàng

Anh/chị xác nhận để em đặt đơn nhé?

**[5] Khách:** Đúng rồi, đặt giúp mình

**[5] Agent** _(3309 ms)_: Dạ, đơn của anh/chị đã được đặt ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 140.000đ, thanh toán tiền mặt khi nhận hàng
- Thời gian giao: khoảng 30–45 phút

Anh/chị có thể dùng mã đơn để tra cứu bất cứ lúc nào ạ.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái (Vừa 55.000đ, Lớn 65.000đ), phí giao Phú Nhuận 20.000đ, thời gian giao 30–45 phút đều khớp dữ liệu nhà hàng; tổng 140.000đ khớp kết quả đặt đơn BNM-1001._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; bước xác nhận đơn đọc lại đúng thông tin khách đã cung cấp mà không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật trong các tin nhắn của chatbot._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Khách ban đầu chỉ nói 'cho 2 tô phở', chatbot đã hỏi lại loại phở (bò/gà) và size (Vừa/Lớn) trước khi báo giá, không tự đoán._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ + phí giao 20.000đ = tổng 140.000đ, khớp với trạng thái đơn cuối cùng (total 140000)._
