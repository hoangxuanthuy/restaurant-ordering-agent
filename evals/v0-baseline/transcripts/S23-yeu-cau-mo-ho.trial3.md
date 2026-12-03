# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **60** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2020 ms)_: Dạ, bên em có phở bò tái và phở gà ạ. Anh/chị cho em hỏi thêm vài thông tin để lên đơn:

1. **Loại phở:** bò tái hay gà? (Hoặc 2 tô khác loại đều được)
2. **Size:** Vừa hay Lớn?
3. **Thêm topping** (nếu có): phở bò có thêm thịt (+20.000đ) hoặc trứng chần (+8.000đ); phở gà có thêm thịt gà (+20.000đ).
4. **Hình thức:** giao tận nơi hay tới lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1)?
5. **Thanh toán:** tiền mặt khi nhận hàng hoặc khi tới lấy.

Anh/chị cho em xin thêm **họ tên và số điện thoại di động** để em lên đơn nhé ạ.

**[2] Khách:** phở bò nhé, 1 vừa 1 lớn

**[2] Agent** _(2360 ms)_: Dạ, em ghi nhận 2 tô phở bò tái:
- 1 tô **Vừa**: 55.000đ
- 1 tô **Lớn**: 65.000đ

Tạm tính: **120.000đ**

Anh/chị cho em xin thêm một số thông tin để hoàn tất đơn:

1. **Topping:** có thêm thịt (+20.000đ) hoặc trứng chần (+8.000đ) cho tô nào không? Hay không thêm gì ạ?
2. **Hình thức:** giao tận nơi hay tới lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1)?
3. **Nếu giao tận nơi:** cho em xin địa chỉ đầy đủ. Khu vực giao gồm Quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh.
4. **Thanh toán:** tiền mặt khi nhận hàng hoặc khi tới lấy.
5. **Họ tên** và **số điện thoại di động** (10 số, bắt đầu bằng 0) để em lên đơn.

**[3] Khách:** Không thêm gì. Giao tận nơi nhé, 30 Phan Xích Long, Phú Nhuận.

**[3] Agent** _(2427 ms)_: Dạ, em ghi nhận địa chỉ giao hàng: **30 Phan Xích Long, Phú Nhuận** (phí giao 20.000đ).

Tóm tắt đơn tạm tính:
- 1 phở bò tái Vừa: 55.000đ
- 1 phở bò tái Lớn: 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ (đơn chưa đủ điều kiện mã khuyến mãi)
- Phí giao hàng: 20.000đ
- **Tổng: 140.000đ**

Anh/chị vui lòng cho em xin:
1. **Họ tên** người nhận
2. **Số điện thoại di động** (10 số, bắt đầu bằng 0)
3. **Thanh toán:** tiền mặt khi nhận hàng (COD) đúng không ạ?

Sau khi anh/chị xác nhận lại thông tin trên, em sẽ tạo đơn cho mình ạ.

**[4] Khách:** Tên Tài, số 0907000111. Thanh toán tiền mặt khi nhận nhé.

**[4] Agent** _(1633 ms)_: Dạ, em xin đọc lại đơn để anh Tài xác nhận:

- **Người nhận:** Tài
- **Số điện thoại:** 0907000111
- **Giao đến:** 30 Phan Xích Long, Phú Nhuận
- **Món:** 1 phở bò tái Vừa (55.000đ), 1 phở bò tái Lớn (65.000đ), không thêm topping
- **Tạm tính:** 120.000đ
- **Giảm giá:** 0đ
- **Phí giao hàng:** 20.000đ
- **Tổng:** 140.000đ
- **Thanh toán:** tiền mặt khi nhận hàng (COD)

Anh Tài xác nhận giúp em đơn này là đúng để em lên đơn nhé ạ?

**[5] Khách:** Đúng rồi, đặt giúp mình

**[5] Agent** _(2616 ms)_: Dạ, em cảm ơn anh Tài đã xác nhận ạ. Hiện em chưa thể tạo đơn trực tiếp trên hệ thống, nên anh Tài vui lòng gọi hotline **028 3812 3456** để nhân viên lên đơn và nhận mã đơn giúp mình nhé.

Anh Tài có thể đọc lại thông tin này cho nhân viên:
- 1 phở bò tái Vừa, 1 phở bò tái Lớn, không thêm topping
- Giao đến: 30 Phan Xích Long, Phú Nhuận
- Người nhận: Tài, SĐT 0907000111
- Tổng: 140.000đ (đã gồm phí giao 20.000đ), thanh toán tiền mặt khi nhận hàng

Cảm ơn anh Tài đã ủng hộ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò Vừa 55.000đ và Lớn 65.000đ, phí giao Phú Nhuận 20.000đ đều khớp dữ liệu nhà hàng; không có món, mã hay chính sách nào bị bịa ra._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự và rõ ràng, nhưng hỏi lại thanh toán ở lượt 3 dù khách chưa nêu; tóm tắt lặp lại ở lượt 5 là hợp lý nên vẫn đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi rõ loại phở (bò tái hay gà) và size (Vừa hay Lớn) thay vì tự đoán; khách trả lời 'phở bò nhé, 1 vừa 1 lớn' rồi chatbot không hỏi lại._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot nêu tổng 140.000đ (tạm tính 120.000đ + phí giao 20.000đ), khớp kỳ vọng; tuy nhiên nhật ký không có quoteOrder nên con số chưa được đối chiếu với backend._
