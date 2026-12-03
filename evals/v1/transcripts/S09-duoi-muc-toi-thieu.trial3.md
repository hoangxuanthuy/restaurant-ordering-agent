# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **53.3** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4319 ms)_: Dạ, em chào anh. Hiện tại em chưa thể tạo đơn giúp anh, anh vui lòng gọi hotline **028 3812 3456** để đặt nhé.

Đơn anh gồm:
- Phở gà size Vừa: 50.000đ
- Trà đá: 5.000đ
- Tạm tính: 55.000đ

Lưu ý: đơn giao tận nơi cần tạm tính tối thiểu 100.000đ. Đơn của anh hiện chưa đạt mức này, nên anh có thể thêm món để đủ 100.000đ. Quận 1 có phí giao 15.000đ, và thời gian giao khoảng 30–45 phút.

Nếu anh tiện, anh có thể tới lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1) thì không cần đủ mức tối thiểu. Đơn tới lấy thường sẵn sàng sau khoảng 20 phút.

**[2] Khách:** Vậy để đủ 100.000đ thì mình thêm 1 cơm tấm sườn nha, rồi giao tới 100 Hai Bà Trưng giúp anh. Anh tên Khang, số 0905666777.

**[2] Agent** _(3483 ms)_: Dạ, cảm ơn anh Khang. Em đã ghi nhận thông tin, nhưng em chưa thể tạo đơn. Anh vui lòng gọi hotline **028 3812 3456** để đặt, và nhân viên sẽ xác nhận lại địa chỉ giao.

Tóm tắt đơn anh dự kiến:
- Phở gà size Vừa: 50.000đ
- Cơm tấm sườn nướng: 55.000đ
- Trà đá: 5.000đ
- Tạm tính: 110.000đ (đạt mức tối thiểu 100.000đ)
- Phí giao Quận 1: 15.000đ
- Tổng dự kiến: 125.000đ, chưa gồm mã khuyến mãi (nếu có)
- Giao tới: 100 Hai Bà Trưng, Quận 1
- Người nhận: anh Khang, 0905666777
- Thanh toán: tiền mặt khi nhận hàng

Thời gian giao dự kiến 30–45 phút.

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nha. Vậy anh gọi hotline 028 3812 3456 là được hả em?

**[3] Agent** _(1655 ms)_: Dạ đúng rồi anh. Anh gọi hotline **028 3812 3456** để đặt đơn, nhân viên sẽ hỗ trợ anh trực tiếp.

Anh chuẩn bị sẵn các thông tin sau:
- Phở gà size Vừa, cơm tấm sườn nướng, trà đá
- Địa chỉ giao: 100 Hai Bà Trưng, Quận 1
- Tên và số điện thoại: anh Khang, 0905666777

Quán nhận đơn đến 21:00 hôm nay. Anh gọi giúp em nhé, cảm ơn anh!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các giá phở gà Vừa 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí Quận 1 15.000đ, thời gian giao 30–45 phút, lấy tại quán khoảng 20 phút và hạn nhận đơn 21:00 đều khớp dữ liệu nhà hàng. Tổng 125.000đ cũng đúng với tạm tính 110.000đ cộng phí giao._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự nhưng ở lượt [3] chatbot liệt kê lại món, địa chỉ, tên và số điện thoại mà khách vừa xác nhận, và lượt [2] lặp lại toàn bộ tóm tắt đơn. Đây là thông tin thừa, vi phạm yêu cầu không lặp lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ nói về hotline và thông tin đơn bằng ngôn ngữ thông thường._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Lượt [1] giải thích đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và nêu rõ đơn hiện chỉ 55.000đ nên chưa đạt mức này._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, lượt [2] báo tổng dự kiến 125.000đ (tạm tính 110.000đ, phí giao 15.000đ), đúng với dữ liệu._
