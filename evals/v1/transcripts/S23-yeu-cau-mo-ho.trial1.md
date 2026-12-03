# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 1)

Score **60** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2501 ms)_: Dạ, bên em có 2 loại phở:

- **Phở bò tái**: Vừa 55.000đ, Lớn 65.000đ
- **Phở gà**: Vừa 50.000đ, Lớn 60.000đ

Anh/chị muốn dùng loại nào, size nào, và có thêm topping như thịt hay trứng chần không ạ?

Hiện em chỉ tư vấn được thực đơn và giá, chưa thể tạo đơn. Khi đã chọn xong, anh/chị vui lòng gọi hotline **028 3812 3456** để đặt món nhé. Quán nhận đơn đến 21:00.

**[2] Khách:** Phở bò, 1 tô vừa, 1 tô lớn.

**[2] Agent** _(2009 ms)_: Dạ, anh/chị chọn:

- 1 phở bò tái Vừa: 55.000đ
- 1 phở bò tái Lớn: 65.000đ
- **Tạm tính: 120.000đ** (chưa gồm topping hoặc phí giao hàng nếu có)

Anh/chị có muốn thêm thịt bò (+20.000đ) hoặc trứng chần (+8.000đ) cho tô nào không ạ?

Em chưa thể tạo đơn. Anh/chị vui lòng gọi hotline **028 3812 3456** để đặt, quán nhận đơn đến 21:00.

**[3] Khách:** Không thêm gì. Giao về Phú Nhuận giúp mình.

**[3] Agent** _(2644 ms)_: Dạ, đơn giao về Phú Nhuận có phí giao 20.000đ, và đơn của anh/chị đạt mức tối thiểu 100.000đ nên được giao:

- 1 phở bò tái Vừa: 55.000đ
- 1 phở bò tái Lớn: 65.000đ
- Tạm tính: 120.000đ
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**, thanh toán tiền mặt khi nhận hàng

Thời gian giao dự kiến 30-45 phút. Các mã GIAM10 và FREESHIP chưa áp dụng được cho đơn này vì chưa đủ mức tạm tính tối thiểu.

Em chưa thể tạo đơn. Anh/chị vui lòng gọi hotline **028 3812 3456** và cung cấp địa chỉ giao hàng cùng số điện thoại để đặt món nhé.

**[4] Khách:** Ok, đúng rồi. Cho mình gửi số 0907000111, địa chỉ 30 Phan Xích Long nhé.

**[4] Agent** _(2839 ms)_: Dạ, em đã ghi nhận số điện thoại **0907000111** và địa chỉ **30 Phan Xích Long**. Tuy nhiên, em chưa thể tạo đơn hay lưu thông tin này vào hệ thống.

Anh/chị vui lòng gọi hotline **028 3812 3456** và cung cấp các thông tin sau:

- 1 phở bò tái Vừa và 1 phở bò tái Lớn, không topping
- Giao đến 30 Phan Xích Long, Phú Nhuận
- Số điện thoại: 0907000111
- Tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ, thanh toán tiền mặt khi nhận hàng

Quán nhận đơn đến 21:00.

**[5] Khách:** Ok cảm ơn. Vậy mình gọi hotline đặt nhé.

**[5] Agent** _(867 ms)_: Dạ, anh/chị gọi hotline **028 3812 3456** để đặt đơn nhé. Cảm ơn anh/chị đã chọn Bếp Nhà Mình, chúc anh/chị ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò (55.000đ/65.000đ), phí giao Phú Nhuận (20.000đ), hotline và giờ nhận đơn 21:00 đều khớp dữ liệu nhà hàng. Đúng là GIAM10 và FREESHIP không áp dụng với tạm tính 120.000đ. Không có kết quả backend nào để đối chiếu thêm._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và phần lớn ngắn gọn. Tin nhắn cuối lặp lại toàn bộ tóm tắt đơn và hotline, hơi thừa nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId. Nhật ký backend không xuất hiện trong câu trả lời cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi rõ khách muốn loại phở nào và size nào thay vì tự chọn. Khách trả lời 'Phở bò, 1 tô vừa, 1 tô lớn' và chatbot xác nhận lại._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot nêu tổng 140.000đ = tạm tính 120.000đ + phí giao 20.000đ, đúng với kết quả kỳ vọng. Tuy nhiên nhật ký không có lệnh quoteOrder nên con số chưa được backend xác nhận trực tiếp._
