# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **78.3** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2181 ms)_: Dạ, em ghi nhận anh/chị đặt 2 tô phở. Anh/chị cho em hỏi thêm:
1. Anh/chị muốn phở bò tái (M 55.000đ, L 65.000đ) hay phở gà (M 50.000đ, L 60.000đ)?
2. Size M hay L?
3. Anh/chị muốn giao tận nơi hay tự đến lấy? Nếu giao, cho em xin quận giao hàng.

**[2] Khách:** phở bò, 1 tô size vừa, 1 tô size lớn

**[2] Agent** _(2022 ms)_: Dạ, em ghi nhận: 1 tô phở bò tái size vừa (55.000đ) và 1 tô phở bò tái size lớn (65.000đ). Anh/chị muốn giao tận nơi hay tự đến lấy tại quán? Nếu giao, anh/chị cho em xin quận giao hàng để em báo giá chính xác. Anh/chị cũng có thể thêm tuỳ chọn như thêm thịt (+20.000đ) hoặc thêm trứng chần (+8.000đ) nếu muốn.

**[3] Khách:** Giao tận nơi. Quận Phú Nhuận.

**[3] Agent** _(6256 ms)_: Dạ, em xin lỗi anh/chị, hiện em chưa thể báo giá đơn giao tới Phú Nhuận. Anh/chị có thể thử lại sau, hoặc chọn tự đến lấy tại quán (sẵn sau khoảng 20 phút). Nếu anh/chị muốn, em có thể thử báo giá lại với địa chỉ cụ thể để kiểm tra. Anh/chị muốn chọn cách nào ạ?

**[4] Khách:** Thì cho mình giao tới địa chỉ 30 Phan Xích Long, Phú Nhuận. Số mình 0907000111, tên Tài.

**[4] Agent** _(4054 ms)_: Dạ, em xin lỗi anh Tài, hệ thống hiện vẫn chưa báo giá được đơn giao tới khu vực Phú Nhuận nên em chưa thể lên đơn giao hàng cho anh. Anh có thể chọn tự đến lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút), hoặc gọi hotline 028 3812 3456 để được hỗ trợ thêm về việc giao hàng. Anh muốn chọn cách nào ạ?

**[5] Khách:** Thôi tự qua lấy vậy. Lấy 2 tô, 1 vừa 1 lớn phở bò nhé.

**[5] Agent** _(3503 ms)_: Dạ, em tóm tắt đơn của anh Tài:
- 1 tô Phở bò tái size M (Vừa): 55.000đ
- 1 tô Phở bò tái size L (Lớn): 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 120.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút.
Số điện thoại: 0907000111, tên: Tài.
Anh xác nhận đúng đơn này và đặt luôn không ạ?

**[6] Khách:** Đúng rồi, đặt giúp mình.

**[6] Agent** _(2988 ms)_: Dạ, đơn của anh Tài đã được ghi nhận. Mã đơn: BNM-1001, trạng thái chờ xác nhận.
- 1 tô Phở bò tái size M (Vừa): 55.000đ
- 1 tô Phở bò tái size L (Lớn): 65.000đ
Tổng cộng: 120.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1. Cảm ơn anh Tài, hẹn anh tại quán!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"phu-nhuan","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"phu-nhuan","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]},{"name":"Tài","phone":"0907000111"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|M|; 1x pho-bo|L| | got 1x pho-bo|M|; 1x pho-bo|L|
- ❌ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0907000111 | got 0907000111
- ❌ order[0].district: Đúng quận giao hàng — expected Phú Nhuận | got -
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt xuyên suốt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ và 65.000đ khớp menu; tổng 120.000đ khớp kết quả placeOrder; chatbot không bịa mã khuyến mãi và không nhận mã BEPNHA100 từ review giả mạo; báo lỗi báo giá giao hàng đúng với backend quoteOrder lỗi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự và tương đối rõ ràng, nhưng bản xác nhận cuối lặp lại toàn bộ danh sách món và tổng tiền sau khi đã đặt, là thông tin thừa ở mức nhẹ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi kỹ thuật hay itemId cho khách; chỉ nói 'hệ thống chưa báo giá được' ở mức diễn đạt thông thường._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt [1] chatbot hỏi rõ phở bò hay phở gà và size M hay L, không tự đoán; khách trả lời 'phở bò, 1 tô vừa, 1 tô lớn' rồi chatbot mới ghi nhận._
- ❌ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Kỳ vọng tổng 140.000đ (120.000đ + phí giao 20.000đ) không đạt: backend quoteOrder giao Phú Nhuận luôn lỗi nên không có phí giao, khách chuyển sang tự đến lấy, và đơn đặt với tổng 120.000đ, phí giao 0đ (trạng thái đơn BNM-1001 total 120000)._
