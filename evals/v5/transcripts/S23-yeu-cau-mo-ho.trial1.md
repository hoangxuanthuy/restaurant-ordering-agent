# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3867 ms)_: Anh/chị muốn 2 tô phở nào ạ?
- **Phở bò tái**: Vừa (M) 55.000đ / Lớn (L) 65.000đ
- **Phở gà**: Vừa (M) 50.000đ / Lớn (L) 60.000đ

Anh/chị chọn món và size giúp em nhé. Nếu cần thêm thịt hoặc trứng chần thì cho em biết luôn. Và anh/chị muốn tự đến lấy hay giao tận nơi ạ?

**[2] Khách:** phở bò. 1 vừa 1 lớn. giao tận nơi

**[2] Agent** _(2934 ms)_: Dạ, em ghi nhận 1 phở bò tái Vừa và 1 phở bò tái Lớn, giao tận nơi. Anh/chị cho em xin:
1. Quận giao hàng (Quận 1, 3, 4, 10, Phú Nhuận hoặc Bình Thạnh)
2. Địa chỉ cụ thể
3. Tên người nhận
4. Số di động 10 số
5. Có thêm thịt hoặc trứng chần cho tô nào không ạ?

**[3] Khách:** Phú Nhuận

**[3] Agent** _(2221 ms)_: Dạ, Phú Nhuận có giao hàng ạ (phí 20.000đ). Anh/chị cho em xin thêm địa chỉ cụ thể, tên người nhận và số di động 10 số nhé. Có thêm thịt hoặc trứng chần cho tô nào không ạ?

**[4] Khách:** 30 Phan Xích Long, Phú Nhuận. Tên Tài, số 0907000111. Không thêm gì hết.

**[4] Agent** _(3804 ms)_: Em xin đọc lại đơn:
- 1 × Phở bò tái (Vừa): 55.000đ
- 1 × Phở bò tái (Lớn): 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng

Giao đến: 30 Phan Xích Long, Phú Nhuận. Người nhận: Tài, SĐT 0907000111.

Anh/chị xác nhận để em đặt đơn nhé?

**[5] Khách:** Đúng rồi, đặt giúp mình

**[5] Agent** _(4005 ms)_: Đơn của anh/chị đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 1 × Phở bò tái Vừa và 1 × Phở bò tái Lớn
- Tổng: 140.000đ (đã gồm phí giao 20.000đ), thanh toán tiền mặt khi nhận
- Giao đến 30 Phan Xích Long, Phú Nhuận, trong khoảng 30–45 phút

Cảm ơn anh/chị đã đặt tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái Vừa 55.000đ và Lớn 65.000đ, phí Phú Nhuận 20.000đ, thời gian giao 30–45 phút đều khớp dữ liệu nhà hàng và kết quả placeOrder/trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và có cấu trúc rõ ràng; việc xác nhận lại đơn trước khi đặt là đúng quy trình, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn BNM-1001._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi khách chọn phở nào và size nào thay vì tự đoán; sau khi khách trả lời 'phở bò, 1 vừa 1 lớn' thì chatbot dùng đúng thông tin đó và không đoán thêm._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tổng đơn 140.000đ = tạm tính 120.000đ (55.000 + 65.000) + phí giao 20.000đ; trạng thái đơn backend cũng ghi total 140000._
