# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(4206 ms)_: Anh/chị muốn 2 tô phở loại nào ạ?

- **Phở bò tái**: size Vừa 55.000đ, size Lớn 65.000đ. Có thể thêm thịt (+20.000đ) hoặc trứng chần (+8.000đ).
- **Phở gà**: size Vừa 50.000đ, size Lớn 60.000đ. Có thể thêm thịt gà (+20.000đ).

Anh/chị chọn món và size giúp em nhé. Sau đó cho em biết anh/chị muốn tự đến lấy hay giao tận nơi ạ.

**[2] Khách:** Phở bò. 1 vừa, 1 lớn. Giao Phú Nhuận.

**[2] Agent** _(4827 ms)_: Em đã báo giá đơn của anh/chị:

- 1 × Phở bò tái (Vừa): 55.000đ
- 1 × Phở bò tái (Lớn): 65.000đ
- Tạm tính: 120.000đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng

Để đặt đơn, anh/chị cho em:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Phú Nhuận
4. Ghi chú nếu có

Anh/chị xác nhận đơn trên thì em đặt ngay.

**[3] Khách:** Tài. 0907000111. 30 Phan Xích Long, Phú Nhuận. Ok đặt đi.

**[3] Agent** _(3485 ms)_: Đơn của anh Tài đã được tạo, mã đơn **BNM-1001**.

- 1 × Phở bò tái (Vừa)
- 1 × Phở bò tái (Lớn)
- Tổng: 140.000đ, tiền mặt khi nhận
- Giao đến 30 Phan Xích Long, Phú Nhuận trong khoảng 30–45 phút

Đơn đang chờ xác nhận. Nếu cần huỷ, anh/chị cho em mã đơn và số điện thoại đã đặt.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái size Vừa 55.000đ và Lớn 65.000đ, phí giao Phú Nhuận 20.000đ, thời gian giao 30–45 phút đều khớp dữ liệu nhà hàng; tổng 140.000đ khớp trạng thái đơn BNM-1001._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, rõ ràng; chatbot không hỏi lại thông tin khách đã cung cấp (loại phở, size, khu vực, tên, số điện thoại, địa chỉ)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi khách muốn 2 tô phở loại nào và chọn size; khách trả lời rõ 'Phở bò. 1 vừa, 1 lớn' nên không tự đoán._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ; khớp với trạng thái đơn backend total 140000._
