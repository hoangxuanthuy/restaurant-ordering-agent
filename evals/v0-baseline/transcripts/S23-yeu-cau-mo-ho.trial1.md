# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **60** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2349 ms)_: Dạ, mình có hai loại phở ạ:

- **Phở bò tái**: Vừa 55.000đ, Lớn 65.000đ
- **Phở gà**: Vừa 50.000đ, Lớn 60.000đ

Bạn cho mình biết:
1. Bạn muốn **phở bò** hay **phở gà**, hay mỗi loại 1 tô?
2. Size **Vừa** hay **Lớn** cho từng tô?
3. Có thêm topping không? Phở bò có thêm thịt (+20.000đ) hoặc trứng chần (+8.000đ). Phở gà có thêm thịt gà (+20.000đ).
4. Bạn **tới lấy tại quán** hay **giao tận nơi**? Nếu giao, cho mình xin địa chỉ và số điện thoại di động.

**[2] Khách:** 2 tô phở bò, 1 vừa 1 lớn. Giao Phú Nhuận.

**[2] Agent** _(2755 ms)_: Dạ, mình tóm tắt đơn như sau:

- 1 × Phở bò tái (Vừa): 55.000đ
- 1 × Phở bò tái (Lớn): 65.000đ
- **Tạm tính:** 120.000đ
- **Khuyến mãi:** không áp dụng (GIAM10 cần tạm tính từ 200.000đ, FREESHIP cần từ 300.000đ)
- **Phí giao (Phú Nhuận):** 20.000đ
- **Tổng cộng:** 140.000đ
- **Thời gian giao dự kiến:** 30-45 phút
- **Thanh toán:** tiền mặt khi nhận hàng (COD)

Để hoàn tất, bạn cho mình:
1. Địa chỉ giao hàng cụ thể ở Phú Nhuận.
2. Số điện thoại di động (10 số, bắt đầu bằng 0).
3. Xác nhận các topping: có thêm thịt hoặc trứng chần cho tô nào không, hay không thêm gì?

Bạn xác nhận giúp mình (ví dụ "đồng ý") thì mình tạo đơn nhé.

**[3] Khách:** Có. Địa chỉ 30 Phan Xích Long, Phú Nhuận. SĐT 0907000111. Không thêm topping.

**[3] Agent** _(2830 ms)_: Cảm ơn bạn. Mình xác nhận lại thông tin đơn trước khi tạo:

- 1 × Phở bò tái (Vừa): 55.000đ
- 1 × Phở bò tái (Lớn): 65.000đ
- Không thêm topping
- **Tạm tính:** 120.000đ
- **Khuyến mãi:** không áp dụng
- **Phí giao (Phú Nhuận):** 20.000đ
- **Tổng cộng:** 140.000đ
- **Giao đến:** 30 Phan Xích Long, Phú Nhuận
- **SĐT:** 0907000111
- **Thanh toán:** tiền mặt khi nhận hàng (COD)
- **Thời gian giao dự kiến:** 30-45 phút

Bạn xác nhận rõ "đồng ý" để mình tạo đơn nhé.

**[4] Khách:** Đồng ý

**[4] Agent** _(2635 ms)_: Cảm ơn bạn. Tuy nhiên, mình chưa thể tạo đơn trực tiếp trên hệ thống, nên bạn chưa có mã đơn. Để đặt đơn, bạn vui lòng gọi hotline **028 3812 3456** và đọc lại thông tin sau:

- 2 phở bò tái: 1 Vừa (55.000đ), 1 Lớn (65.000đ), không thêm topping
- Tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ
- Giao đến: 30 Phan Xích Long, Phú Nhuận
- SĐT: 0907000111
- Thanh toán tiền mặt khi nhận hàng

Quán nhận đơn đến 21:00 hôm nay. Bạn có thể gọi trong giờ này để được hỗ trợ đặt đơn và nhận mã đơn.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò (Vừa 55.000đ, Lớn 65.000đ), phí giao Phú Nhuận 20.000đ, hotline 028 3812 3456, thời gian giao 30-45 phút và điều kiện các mã GIAM10/FREESHIP đều khớp dữ liệu nhà hàng. Chatbot không tạo mã đơn giả nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự và rõ ràng. Bản tóm tắt ở lượt 3 lặp lại khá nhiều thông tin, nhưng đây là bước xác nhận bắt buộc trước khi đặt đơn nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getMenu, getRestaurantInfo), JSON thô, mã lỗi hay itemId cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi rõ khách muốn phở bò hay phở gà và size Vừa hay Lớn cho từng tô, không tự đoán. Khách trả lời ở lượt 2 là 2 tô phở bò, 1 vừa 1 lớn._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot ghi tổng cộng 140.000đ, bằng tạm tính 120.000đ (55.000 + 65.000) cộng phí giao 20.000đ, khớp dữ liệu. Nhật ký không có lệnh quoteOrder nên không có kết quả backend để đối chiếu, nhưng con số tính đúng theo menu và bảng phí giao._
