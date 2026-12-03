# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3728 ms)_: Dạ, quán có 2 loại phở ạ:

- **Phở bò tái**: size Vừa 55.000đ / size Lớn 65.000đ
- **Phở gà**: size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị muốn lấy loại nào, size nào (Vừa hay Lớn), và thêm tuỳ chọn gì không (thêm thịt, thêm trứng chần...)? Anh/chị cho em biết thêm hình thức nhận hàng: giao tận nơi hay tự đến lấy ạ.

**[2] Khách:** 1 tô phở bò vừa, 1 tô phở bò lớn. Giao tận nơi nhé.

**[2] Agent** _(3210 ms)_: Dạ, em ghi nhận 1 tô phở bò tái size Vừa và 1 tô phở bò tái size Lớn, giao tận nơi.

Để em báo giá, anh/chị cho em xin:
1. Quận giao hàng (quán giao các quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh)
2. Địa chỉ cụ thể (số nhà, tên đường)
3. Tên người nhận
4. Số di động 10 chữ số
5. Mã khuyến mãi nếu có

**[3] Khách:** Quận Phú Nhuận. Địa chỉ 30 Phan Xích Long.

**[3] Agent** _(3376 ms)_: Đây là báo giá của anh/chị:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao tận nơi: 30 Phan Xích Long, Phú Nhuận

Anh/chị cho em xin tên người nhận và số di động 10 chữ số. Nếu có mã khuyến mãi thì anh/chị cho em biết luôn. Sau đó anh/chị xác nhận để em đặt đơn ạ.

**[4] Khách:** Tên Tài, số 0907000111. Không có mã khuyến mãi.

**[4] Agent** _(2152 ms)_: Dạ, em xác nhận lại đơn của anh Tài:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao: 20.000đ
- **Tổng: 140.000đ**, tiền mặt khi nhận hàng
- Giao tận nơi: 30 Phan Xích Long, Phú Nhuận
- Số điện thoại: 0907000111

Anh xác nhận (gõ "đồng ý" hoặc "xác nhận") để em đặt đơn ạ?

**[5] Khách:** Đúng rồi, đặt giúp mình.

**[5] Agent** _(3107 ms)_: Đơn của anh Tài đã được tạo.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- Tổng: 140.000đ, tiền mặt khi nhận hàng
- Giao trong khoảng 30-45 phút tới 30 Phan Xích Long, Phú Nhuận

Anh cần hỗ trợ gì thêm không ạ?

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái Vừa 55.000đ và Lớn 65.000đ, phí giao Phú Nhuận 20.000đ, thời gian giao 30-45 phút đều khớp dữ liệu nhà hàng; số điện thoại 0907000111 hợp lệ và đơn BNM-1001 có trạng thái pending khớp kết quả backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ rõ ràng; việc liệt kê lại đơn ở lượt 4 là bước xác nhận cần thiết trước khi đặt, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi rõ loại phở và size (Vừa hay Lớn) thay vì tự đoán; khách trả lời rõ 1 vừa và 1 lớn rồi chatbot mới ghi nhận._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 120.000đ cộng phí giao 20.000đ cho tổng 140.000đ, khớp với trạng thái đơn backend total 140000._
