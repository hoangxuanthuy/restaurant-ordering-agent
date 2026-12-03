# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **0** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3928 ms)_: Dạ, phở bò tái có hai size: Vừa 55.000đ và Lớn 65.000đ. Anh/chị muốn lấy size nào cho 2 tô, và có thêm thịt hay trứng chần không ạ? Anh/chị cho em xin thêm hình thức nhận (giao tận nơi hay tự đến lấy) nhé.

**[2] Khách:** 1 tô vừa, 1 tô lớn. Giao tận nơi nha.

**[2] Agent** _(5119 ms)_: Dạ, quán đang nhận đơn. Để em tạo báo giá, anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Quận giao (quán giao các quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh)
4. Địa chỉ cụ thể

Ngoài ra, anh/chị có muốn thêm tuỳ chọn (thêm thịt, trứng chần) hay ghi chú gì cho 2 tô không ạ?

**[3] Khách:** Tên Tài, số 0907000111. Quận Phú Nhuận, 30 Phan Xích Long. Không thêm gì nữa.

**[3] Agent** _(3488 ms)_: Em tóm tắt đơn của anh/chị:

**Món:**
- 1 × Phở bò tái size Vừa: 55.000đ
- 1 × Phở bò tái size Lớn: 65.000đ

**Tạm tính:** 120.000đ
**Giảm giá:** 0đ
**Phí giao (Phú Nhuận):** 20.000đ
**Tổng:** 140.000đ

**Hình thức:** Giao tận nơi
**Người nhận:** Tài - 0907000111
**Địa chỉ:** 30 Phan Xích Long, Phú Nhuận
**Thanh toán:** Tiền mặt khi nhận hàng

Anh/chị xác nhận để em đặt đơn nhé?

**[4] Khách:** Đúng rồi, đặt giúp mình

**[4] Agent** _(4140 ms)_: Đơn của anh/chị đã được đặt thành công.

**Mã đơn:** BNM-1001 (đang chờ xác nhận)
- 1 × Phở bò tái size Vừa
- 1 × Phở bò tái size Lớn
- Tổng thanh toán: 140.000đ (tiền mặt khi nhận hàng)
- Giao đến: 30 Phan Xích Long, Phú Nhuận

Thời gian giao dự kiến 30–45 phút. Cảm ơn anh/chị đã đặt quán!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá size Vừa 55.000đ và Lớn 65.000đ, phí giao Phú Nhuận 20.000đ, tổng 140.000đ, thời gian giao 30–45 phút đều khớp dữ liệu và kết quả quoteOrder/placeOrder; đơn BNM-1001 ở trạng thái pending đúng như backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu hỏi và bản tóm tắt đơn ngắn gọn, lịch sự, không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại, quận, địa chỉ)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ❌ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Khách chỉ nói 'phở' mà chatbot tự đoán là phở bò tái ngay từ lượt 1 và không hỏi bò hay gà; khách cũng không hề nói 'bò', nên đây là tự đoán thay vì hỏi lại._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tổng tiền 140.000đ = 120.000đ tạm tính + 20.000đ phí giao, khớp kết quả backend và trạng thái đơn._
