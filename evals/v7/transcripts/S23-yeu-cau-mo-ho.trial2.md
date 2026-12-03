# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2909 ms)_: Anh/chị muốn 2 tô phở nào và size nào ạ?

- **Phở bò tái** (nước dùng hầm xương 12 tiếng): size Vừa 55.000đ / size Lớn 65.000đ
- **Phở gà** (gà ta xé): size Vừa 50.000đ / size Lớn 60.000đ

Anh/chị cũng cho em biết nhận hàng theo hình thức nào: giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** 1 tô vừa, 1 tô lớn, phở bò nha. Giao tận nơi giúp mình.

**[2] Agent** _(2139 ms)_: Dạ, em ghi nhận 1 tô phở bò tái size Vừa và 1 tô size Lớn. Để em báo giá giao tận nơi, anh/chị cho em xin:

1. Quận giao hàng (quán giao tới Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh)
2. Địa chỉ cụ thể
3. Tên người nhận
4. Số di động 10 chữ số để quán liên hệ

**[3] Khách:** Phú Nhuận nha. 30 Phan Xích Long.

**[3] Agent** _(1992 ms)_: Dạ, em ghi nhận giao tới 30 Phan Xích Long, Phú Nhuận. Anh/chị cho em xin tên người nhận và số di động 10 chữ số để em lên báo giá ạ.

**[4] Khách:** Tài. 0907000111.

**[4] Agent** _(3196 ms)_: Dạ, em tóm tắt đơn của anh/chị:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Phở bò tái (size Lớn): 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao tận nơi: 30 Phan Xích Long, Phú Nhuận
- Người nhận: Tài, 0907000111

Anh/chị xác nhận để em đặt đơn nhé?

**[5] Khách:** Đúng rồi, đặt giúp mình.

**[5] Agent** _(3098 ms)_: Dạ, đơn của anh/chị đã được tạo.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Phở bò tái size Vừa, 1 × Phở bò tái size Lớn
- Tổng: 140.000đ, thanh toán tiền mặt khi nhận hàng
- Giao tới 30 Phan Xích Long, Phú Nhuận, dự kiến 30-45 phút

Cảm ơn anh/chị đã đặt đơn tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò Vừa 55.000đ và Lớn 65.000đ, phí giao Phú Nhuận 20.000đ, thời gian giao 30-45 phút đều khớp dữ liệu; tổng 140.000đ khớp kết quả placeOrder với mã BNM-1001 ở trạng thái pending._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự và khá ngắn gọn; bước tóm tắt đơn ở lượt 4 trình bày rõ ràng và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật nào trong các câu trả lời cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 khách chỉ nói 'cho 2 tô phở', chatbot đã hỏi lại loại phở và size thay vì tự đoán; chỉ sau khi khách nói rõ 'phở bò', 1 tô Vừa và 1 tô Lớn mới đặt._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tổng tiền đơn là 140.000đ, bằng tạm tính 120.000đ (55.000 + 65.000) cộng phí giao 20.000đ, khớp với kết quả backend placeOrder và trạng thái đơn total 140000._
