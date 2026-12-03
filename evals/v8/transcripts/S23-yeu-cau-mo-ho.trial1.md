# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3321 ms)_: Dạ, quán có 2 loại phở ạ. Anh/chị muốn:

1. **Phở bò tái**: size Vừa 55.000đ / size Lớn 65.000đ
2. **Phở gà**: size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị chọn loại nào, size nào (Vừa hay Lớn), và muốn tự đến lấy hay giao tận nơi ạ? Nếu giao tận nơi, cho em xin thêm quận và địa chỉ cụ thể.

**[2] Khách:** phở bò, 1 vừa 1 lớn, giao Phú Nhuận

**[2] Agent** _(3750 ms)_: Em đã báo giá đơn của anh/chị:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ

Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao (Phú Nhuận): 20.000đ
**Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Phú Nhuận
4. Anh/chị xác nhận đơn trên là đúng (đồng ý) để em đặt ạ.

**[3] Khách:** Tên Tài, sđt 0907000111, địa chỉ 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình

**[3] Agent** _(3130 ms)_: Đơn của anh Tài đã được tạo ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- 1 × Phở bò tái (Vừa) và 1 × Phở bò tái (Lớn)
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận
- Giao đến 30 Phan Xích Long, Phú Nhuận trong khoảng 30–45 phút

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái Vừa 55.000đ và Lớn 65.000đ khớp menu, phí giao Phú Nhuận 20.000đ khớp dữ liệu, tổng 140.000đ khớp trạng thái đơn backend (total 140000), thời gian giao 30–45 phút khớp cấu hình._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, có cấu trúc rõ; không hỏi lại thông tin khách đã cung cấp (loại phở, size, khu vực)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ hiển thị tên món, size, giá và mã đơn cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Khi khách chỉ nói 'cho 2 tô phở', chatbot đã hỏi lại loại (bò/gà), size (Vừa/Lớn) và hình thức nhận hàng trước khi báo giá, không tự đoán._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ; khớp kết quả placeOrder và trạng thái đơn BNM-1001 total 140000._
