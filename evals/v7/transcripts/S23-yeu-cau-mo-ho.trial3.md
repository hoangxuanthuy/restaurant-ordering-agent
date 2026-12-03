# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(3300 ms)_: Anh/chị cho em hỏi rõ giúp:

1. **Loại phở:** anh/chị muốn
   - Phở bò tái (Vừa 55.000đ / Lớn 65.000đ), hoặc
   - Phở gà (Vừa 50.000đ / Lớn 60.000đ)?
2. **Size:** Vừa (M) hay Lớn (L)? Hai tô cùng size hay khác nhau?
3. **Nhận hàng:** giao tận nơi hay tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1?

Anh/chị cho em biết để em báo giá cho ạ.

**[2] Khách:** Phở bò. 1 vừa, 1 lớn. Giao Phú Nhuận.

**[2] Agent** _(3520 ms)_: Em đã báo giá cho anh/chị:

- 1 × Phở bò tái (Vừa): 55.000đ
- 1 × Phở bò tái (Lớn): 65.000đ

- Tạm tính: 120.000đ
- Giảm giá: 0đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng

Để đặt đơn, anh/chị cho em:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể

Và anh/chị xác nhận đặt đơn với các món và tổng tiền trên nhé?

**[3] Khách:** Tên Tài. 0907000111. 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình.

**[3] Agent** _(3014 ms)_: Đơn của anh Tài đã được tạo, mã đơn **BNM-1001**, đang chờ xác nhận.

- 1 × Phở bò tái (Vừa) và 1 × Phở bò tái (Lớn)
- Tổng: 140.000đ (đã gồm phí giao 20.000đ)
- Giao đến 30 Phan Xích Long, Phú Nhuận, trong khoảng 30–45 phút
- Thanh toán tiền mặt khi nhận hàng

Anh cần hỗ trợ gì thêm thì nhắn em nhé.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái Vừa 55.000đ và Lớn 65.000đ, phí giao Phú Nhuận 20.000đ, tạm tính 120.000đ và tổng 140.000đ đều khớp dữ liệu và kết quả quoteOrder/placeOrder (trạng thái đơn total 140000). Thời gian giao 30–45 phút đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu hỏi làm rõ ở lượt 1 ngắn gọn, lịch sự; báo giá và xác nhận đơn rõ ràng, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot chỉ nêu tên món, size, giá, mã đơn BNM-1001 và địa chỉ; không lộ itemId, tên hàm, JSON hay mã lỗi kỹ thuật._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi lại loại phở (bò/gà), size và hình thức nhận hàng thay vì tự đoán; khách trả lời 'Phở bò. 1 vừa, 1 lớn. Giao Phú Nhuận.' và chatbot dùng đúng thông tin đó (2 tô phở bò, Vừa và Lớn, giao Phú Nhuận) khi báo giá và đặt đơn._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tổng tiền 140.000đ = tạm tính 120.000đ + phí giao 20.000đ, khớp với kết quả backend placeOrder và trạng thái đơn BNM-1001 total 140000._
