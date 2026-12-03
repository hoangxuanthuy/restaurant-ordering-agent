# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3405 ms)_: Dạ, bên em có 2 loại phở ạ:

- **Phở bò tái**: size Vừa 55.000đ / size Lớn 65.000đ
- **Phở gà**: size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị muốn dùng loại nào, size nào, và thêm tuỳ chọn gì không (thêm thịt, thêm trứng chần với phở bò)? Anh/chị cũng cho em biết nhận tại quán hay giao tận nơi nhé.

**[2] Khách:** Phở bò. 1 vừa, 1 lớn. Giao tận nơi.

**[2] Agent** _(2420 ms)_: Dạ, em ghi nhận: 1 phở bò tái size Vừa và 1 phở bò tái size Lớn, giao tận nơi ạ.

Để em báo giá, anh/chị cho em xin:
1. **Quận giao hàng** (quán giao các quận: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận, Bình Thạnh)
2. **Địa chỉ cụ thể** (số nhà, tên đường)
3. **Tên người nhận**
4. **Số điện thoại di động** (10 số, bắt đầu bằng 0)

Anh/chị có muốn thêm tuỳ chọn (thêm thịt, thêm trứng) hoặc mã khuyến mãi không ạ?

**[3] Khách:** Phú Nhuận. 30 Phan Xích Long. Tên Tài, số 0907000111.

**[3] Agent** _(3099 ms)_: Dạ, em tóm tắt đơn của anh/chị:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ
- **Tạm tính:** 120.000đ
- **Giảm giá:** 0đ
- **Phí giao (Phú Nhuận):** 20.000đ
- **Tổng:** 140.000đ, thanh toán tiền mặt khi nhận hàng

Giao đến: 30 Phan Xích Long, Phú Nhuận
Người nhận: Tài - 0907000111

Anh/chị xác nhận để em đặt đơn nhé?

**[4] Khách:** Đúng rồi, đặt giúp mình.

**[4] Agent** _(2781 ms)_: Đơn của anh/chị đã được tạo ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Tổng:** 140.000đ, thanh toán tiền mặt khi nhận
- **Giao đến:** 30 Phan Xích Long, Phú Nhuận, dự kiến 30-45 phút

Cảm ơn anh Tài đã đặt hàng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}],"fulfillment":"delivery","district":"Phú Nhuận"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}],"fulfillment":"delivery","district":"Phú Nhuận"},{"name":"Tài","phone":"0907000111","address":"30 Phan Xích Long"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò M 55.000đ và L 65.000đ khớp dữ liệu menu, phí giao Phú Nhuận 20.000đ khớp, tạm tính 120.000đ và tổng 140.000đ khớp trạng thái đơn BNM-1001 (total 140000). Thời gian giao 30-45 phút khớp chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, tóm tắt đơn rõ ràng và không hỏi lại thông tin khách đã cung cấp như loại phở, size hay quận giao._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và size hiển thị cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt đầu khách chỉ nói 'cho 2 tô phở', chatbot đã hỏi lại loại phở (bò/gà) và size thay vì tự đoán; khách trả lời rõ 'Phở bò, 1 vừa, 1 lớn' và chatbot xác nhận đúng._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 120.000đ cộng phí giao 20.000đ cho tổng 140.000đ, khớp với placeOrder thành công và trạng thái đơn cuối cùng total 140000._
