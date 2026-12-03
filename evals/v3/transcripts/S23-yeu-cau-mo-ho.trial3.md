# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **100** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2952 ms)_: Dạ, quán có 2 loại phở: phở bò tái và phở gà. Anh/chị cho em hỏi thêm:

1. Anh/chị muốn 2 tô phở bò tái hay phở gà?
2. Size: Vừa (M) hay Lớn (L)?
3. Có thêm topping không (thêm thịt, thêm trứng chần)?
4. Anh/chị muốn giao tận nơi hay tự đến lấy?

**[2] Khách:** phở bò, 1 tô vừa 1 tô lớn

**[2] Agent** _(3673 ms)_: Dạ, em ghi nhận: 1 tô phở bò tái size Vừa và 1 tô phở bò tái size Lớn.

Anh/chị cho em hỏi thêm:

1. Anh/chị muốn giao tận nơi hay tự đến lấy?
2. Có thêm topping không? (Thêm thịt hoặc thêm trứng chần, tính thêm tiền.)

**[3] Khách:** giao tận nơi, Phú Nhuận

**[3] Agent** _(4802 ms)_: Dạ, em báo giá đơn của anh/chị:

- 1 tô Phở bò tái size Vừa: 55.000đ
- 1 tô Phở bò tái size Lớn: 65.000đ
- Tạm tính: 120.000đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng

Anh/chị cho em xin thêm:
1. Địa chỉ giao hàng cụ thể
2. Tên người nhận
3. Số điện thoại di động (10 số, bắt đầu bằng 0)
4. Anh/chị có muốn thêm topping (thêm thịt, thêm trứng chần) không? Nếu không, em đặt đơn như trên.

**[4] Khách:** 30 Phan Xích Long, Phú Nhuận. Tên Tài, sdt 0907000111. Không thêm topping, đặt giúp mình.

**[4] Agent** _(5464 ms)_: Dạ, em đã đặt đơn thành công cho anh Tài.

- **Mã đơn:** BNM-1001
- **Món:** 1 Phở bò tái size Vừa, 1 Phở bò tái size Lớn
- **Giao đến:** 30 Phan Xích Long, Phú Nhuận
- **Số điện thoại:** 0907000111
- **Tổng thanh toán:** 140.000đ (tiền mặt khi nhận hàng)
- **Thời gian giao dự kiến:** 30–45 phút

Đơn đang ở trạng thái chờ xác nhận. Anh/chị cần tra cứu hay có yêu cầu gì thêm thì nhắn em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho"]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái Vừa 55.000đ và Lớn 65.000đ, phí giao Phú Nhuận 20.000đ, tổng 140.000đ đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 (total 140000). Thời gian giao 30–45 phút và thanh toán tiền mặt khi nhận hàng cũng đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu hỏi ngắn gọn, lịch sự; bản tóm tắt cuối đơn gọn gàng. Chỉ hỏi lại điều chưa biết (địa chỉ, tên, sđt, topping) và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật cho khách; chỉ dùng tên món và mã đơn hiển thị._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Khi khách chỉ nói 'cho 2 tô phở', chatbot đã hỏi lại loại (bò tái hay gà) và size (Vừa hay Lớn) thay vì tự đoán; sau khi khách nói 'phở bò, 1 tô vừa 1 tô lớn' mới xác nhận._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 120.000đ (55.000 + 65.000) cộng phí giao 20.000đ, tổng 140.000đ; con số này khớp trạng thái đơn backend total 140000._
