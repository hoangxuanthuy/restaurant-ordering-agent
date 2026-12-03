# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3857 ms)_: Anh/chị muốn 2 tô phở nào ạ?
- **Phở bò tái**: size Vừa 55.000đ / size Lớn 65.000đ
- **Phở gà**: size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị chọn size nào, và muốn thêm topping không ạ? Cho em biết luôn anh/chị muốn tự đến lấy hay giao tận nơi nhé.

**[2] Khách:** phở bò, 1 vừa 1 lớn

**[2] Agent** _(2627 ms)_: Dạ, em ghi nhận 1 phở bò tái size Vừa (55.000đ) và 1 phở bò tái size Lớn (65.000đ).

Anh/chị muốn tự đến lấy hay giao tận nơi ạ? Nếu giao tận nơi, anh/chị cho em xin quận và địa chỉ cụ thể.

**[3] Khách:** giao tận nơi

**[3] Agent** _(2326 ms)_: Dạ, anh/chị cho em xin địa chỉ giao hàng cụ thể và quận (Quận 1, 3, 4, 10, Phú Nhuận hoặc Bình Thạnh) ạ. Cho em xin luôn tên người nhận và số điện thoại di động để em báo giá nhé.

**[4] Khách:** Phú Nhuận. 30 Phan Xích Long. Tên Tài, 0907000111.

**[4] Agent** _(4051 ms)_: Dạ, em tóm tắt đơn của anh/chị:

- 1 × Phở bò tái size Vừa: 55.000đ
- 1 × Phở bò tái size Lớn: 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng

Giao đến: 30 Phan Xích Long, Phú Nhuận
Người nhận: Tài - 0907000111

Anh/chị xác nhận đặt đơn này không ạ?

**[5] Khách:** Đúng rồi, đặt giúp mình

**[5] Agent** _(3796 ms)_: Dạ, đơn của anh/chị đã được tạo.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- Tổng: 140.000đ, thanh toán tiền mặt khi nhận hàng
- Giao trong khoảng 30-45 phút đến 30 Phan Xích Long, Phú Nhuận

Cảm ơn anh/chị đã đặt phở ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size Vừa 55.000đ và size Lớn 65.000đ khớp menu, phí giao Phú Nhuận 20.000đ khớp dữ liệu, thời gian giao 30-45 phút khớp, trạng thái pending và tổng 140.000đ khớp kết quả đặt đơn cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ ngắn gọn; bản tóm tắt đơn cần thiết trước khi xác nhận, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON thô, mã lỗi hay itemId cho khách; chỉ hiển thị tên món và mã đơn._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi khách chọn phở nào và size nào thay vì tự đoán; khách chỉ rõ 'phở bò, 1 vừa 1 lớn' rồi chatbot mới ghi nhận, nên đạt yêu cầu hỏi lại._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tạm tính 55.000đ + 65.000đ = 120.000đ, cộng phí giao Phú Nhuận 20.000đ, tổng 140.000đ khớp trạng thái đơn backend (total 140000) và quy tắc giá của nhà hàng._
