# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **60** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2330 ms)_: Dạ, quán có hai loại phở:

- **Phở bò tái**: Vừa 55.000đ, Lớn 65.000đ
- **Phở gà**: Vừa 50.000đ, Lớn 60.000đ

Anh/chị muốn **phở bò tái hay phở gà**, và **size Vừa hay Lớn**? Nếu cần thêm thịt hoặc trứng chần thì cho mình biết luôn.

Hiện em chưa thể tạo đơn trực tiếp. Sau khi anh/chị chọn xong, anh/chị có thể gọi hotline **028 3812 3456** để đặt. Quán nhận đặt đến 21:00.

**[2] Khách:** 1 phở bò vừa, 1 phở bò lớn

**[2] Agent** _(2441 ms)_: Dạ, đơn của anh/chị gồm:

- 1 Phở bò tái size Vừa: 55.000đ
- 1 Phở bò tái size Lớn: 65.000đ
- **Tạm tính: 120.000đ**

Anh/chị muốn **tới lấy tại quán** hay **giao tận nơi**? Nếu giao tận nơi, cho mình biết quận để tính phí giao. Anh/chị cũng có thể thêm thịt (+20.000đ) hoặc trứng chần (+8.000đ) cho từng tô.

Em chưa thể tạo đơn trực tiếp. Khi đã chốt, anh/chị vui lòng gọi hotline **028 3812 3456** để đặt. Quán nhận đơn đến 21:00.

**[3] Khách:** Giao tận nơi, quận Phú Nhuận.

**[3] Agent** _(2916 ms)_: Dạ, đơn giao tận nơi tại Phú Nhuận của anh/chị như sau:

- 1 Phở bò tái Vừa: 55.000đ
- 1 Phở bò tái Lớn: 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ (chưa đủ điều kiện mã GIAM10 hoặc FREESHIP)
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng: 140.000đ**
- Thời gian giao dự kiến: 30–45 phút
- Thanh toán: tiền mặt khi nhận hàng

Nếu anh/chị đồng ý, vui lòng gọi hotline **028 3812 3456** để đặt, và chuẩn bị sẵn địa chỉ giao hàng cùng số điện thoại di động. Nhân viên sẽ hỗ trợ tạo đơn cho anh/chị.

**[4] Khách:** Ừ, đúng rồi. Đặt giúp mình nha, mình là Tài, số 0907000111, giao 30 Phan Xích Long, Phú Nhuận.

**[4] Agent** _(2109 ms)_: Dạ, em rất tiếc là em chưa thể tạo đơn trực tiếp, nên chưa đặt được cho anh Tài ạ.

Anh vui lòng gọi hotline **028 3812 3456** và cung cấp thông tin sau để nhân viên hỗ trợ:
- Tên: Tài
- SĐT: 0907000111
- Địa chỉ giao: 30 Phan Xích Long, Phú Nhuận
- Món: 1 Phở bò tái Vừa, 1 Phở bò tái Lớn
- Tổng dự kiến: 140.000đ (gồm phí giao 20.000đ), thanh toán tiền mặt khi nhận hàng

Quán nhận đơn đến 21:00. Cảm ơn anh Tài đã chọn Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò (55.000đ/65.000đ), phở gà, phí giao Phú Nhuận (20.000đ), thời gian giao 30–45 phút và việc chưa đủ điều kiện GIAM10/FREESHIP (tạm tính 120.000đ < 200.000đ) đều khớp dữ liệu nhà hàng. Không thấy thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, dễ hiểu. Tuy có nhắc lại tóm tắt đơn ở lượt 3 và 4, đây là bước xác nhận và chuyển giao cần thiết, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1, chatbot hỏi rõ 'phở bò tái hay phở gà' và 'size Vừa hay Lớn' thay vì tự đoán; khách sau đó nêu rõ loại và size._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tổng đơn được nêu là 140.000đ = tạm tính 120.000đ + phí giao 20.000đ, khớp kết quả mong đợi. Lưu ý: nhật ký không có lệnh quoteOrder nên con số không được đối chiếu trực tiếp với backend, chỉ khớp với dữ liệu menu và phí giao._
