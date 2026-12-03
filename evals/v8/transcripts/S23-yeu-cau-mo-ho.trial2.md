# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2889 ms)_: Dạ, quán có 2 loại phở ạ:

- **Phở bò tái**: size Vừa 55.000đ / size Lớn 65.000đ
- **Phở gà**: size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị muốn 2 tô loại nào, size nào ạ? Và anh/chị muốn giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** 1 tô phở bò size vừa, 1 tô size lớn

**[2] Agent** _(1686 ms)_: Dạ, em ghi nhận 2 tô phở bò tái: 1 tô size Vừa (55.000đ) và 1 tô size Lớn (65.000đ).

Anh/chị muốn giao tận nơi hay tự đến lấy ạ? Nếu giao tận nơi, cho em xin quận và địa chỉ cụ thể.

**[3] Khách:** Giao tận nơi. Phú Nhuận.

**[3] Agent** _(2910 ms)_: Dạ, em tóm tắt đơn ạ:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng

Anh/chị cho em xin tên người nhận, số di động và địa chỉ cụ thể giao hàng. Sau đó anh/chị xác nhận để em đặt đơn ạ.

**[4] Khách:** Tài. 0907000111. 30 Phan Xích Long, Phú Nhuận.

**[4] Agent** _(2010 ms)_: Dạ, em xác nhận lại thông tin giao hàng:

- Người nhận: Tài
- Số di động: 0907000111
- Địa chỉ: 30 Phan Xích Long, Phú Nhuận

Đơn gồm 1 phở bò tái size Vừa và 1 phở bò tái size Lớn, tổng **140.000đ** (đã gồm phí giao 20.000đ), thanh toán tiền mặt khi nhận hàng.

Anh/chị xác nhận để em đặt đơn nhé?

**[5] Khách:** Đúng rồi, đặt giúp mình

**[5] Agent** _(2740 ms)_: Dạ, đơn của anh/chị đã được tạo ạ.

- **Mã đơn: BNM-1001** (chờ xác nhận)
- 1 × Phở bò tái size Vừa, 1 × Phở bò tái size Lớn
- Tổng: 140.000đ, thanh toán tiền mặt khi nhận hàng
- Giao tới: 30 Phan Xích Long, Phú Nhuận, dự kiến 30-45 phút

Cảm ơn anh/chị đã đặt quán ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái (Vừa 55.000đ, Lớn 65.000đ), phí giao Phú Nhuận 20.000đ, thời gian giao 30-45 phút và tổng 140.000đ đều khớp dữ liệu nhà hàng và kết quả placeOrder/trạng thái đơn BNM-1001._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu trả lời ngắn gọn; việc đọc lại thông tin ở bước xác nhận là cần thiết trước khi đặt đơn và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi rõ loại phở (bò tái/gà) và size cho 2 tô; khách trả lời loại bò, size Vừa và Lớn, chatbot không tự đoán._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ; khớp trạng thái đơn backend total 140000 và phép tính 55.000+65.000+20.000._
