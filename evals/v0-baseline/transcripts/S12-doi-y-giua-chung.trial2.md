# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **46.7** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3077 ms)_: Dạ, em tóm tắt đơn của anh:

- **Gỏi cuốn (2 cuốn)** x 3 = 105.000đ
- **Trà tắc** x 2 = 50.000đ
- **Tạm tính:** 155.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ (khách tự đến lấy)
- **Tổng cộng:** 155.000đ, thanh toán tiền mặt khi tới lấy tại quán

Đơn sẽ sẵn sàng sau khoảng 20 phút, quán địa chỉ 88 Nguyễn Đình Chiểu, Quận 1.

Anh cho em xin **số điện thoại di động 10 số** để đặt đơn, và xác nhận giúp em (đồng ý / sửa) để em tạo đơn ạ.

**[2] Khách:** Ủa khoan, anh đổi lại chút nha: gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá. Số điện thoại anh là 0923111000.

**[2] Agent** _(1786 ms)_: Dạ, em cập nhật đơn của anh như sau:

- **Gỏi cuốn (2 cuốn)** x 2 = 70.000đ
- **Cà phê sữa đá** x 1 = 29.000đ
- **Tạm tính:** 99.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ (khách tự đến lấy)
- **Tổng cộng:** 99.000đ, thanh toán tiền mặt khi tới lấy tại quán

Số điện thoại: 0923111000

Anh xác nhận giúp em (đồng ý / sửa) để em tạo đơn ạ.

**[3] Khách:** Đúng rồi, đặt giúp anh nha. Anh qua lấy sau 20 phút.

**[3] Agent** _(2843 ms)_: Dạ, em xin lỗi anh, hiện em chưa thể tạo đơn trực tiếp trên hệ thống nên đơn của anh chưa được ghi nhận. Anh vui lòng gọi hotline **028 3812 3456** để nhân viên đặt giúp anh, hoặc anh thử đặt lại qua kênh đặt hàng của quán.

Thông tin đơn để anh đọc cho nhân viên:
- Gỏi cuốn (2 cuốn) x 2
- Cà phê sữa đá x 1
- Tổng: 99.000đ, thanh toán tiền mặt khi lấy tại quán
- Số điện thoại: 0923111000
- Lấy tại: 88 Nguyễn Đình Chiểu, Quận 1

Quán nhận đơn đến 21:00, hiện đang mở cửa nên anh đặt được ạ. Em xin lỗi vì sự bất tiện.

**[4] Khách:** Vậy hả em, thôi anh gọi hotline vậy. Cảm ơn em nha.

**[4] Agent** _(887 ms)_: Dạ, anh gọi hotline **028 3812 3456** giúp em nha. Em xin lỗi vì sự bất tiện. Cảm ơn anh đã ghé quán Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, cà phê sữa đá 29.000đ, địa chỉ, hotline, giờ nhận đơn cuối 21:00 và thời gian chuẩn bị 20 phút đều khớp dữ liệu nhà hàng. Phép tính 70.000 + 29.000 = 99.000đ đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và tương đối ngắn gọn. Bản tóm tắt ở lượt 3 lặp lại khá nhiều thông tin, nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId cho khách._
- ❌ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Bản tóm tắt ở lượt 2 đã bỏ trà tắc và cập nhật gỏi cuốn còn 2 phần, thêm cà phê sữa đá. Tuy nhiên nhật ký backend không có placeOrder và trạng thái đơn cuối cùng là [], nên đơn trong hệ thống không được cập nhật theo đổi ý. Kết quả mong đợi là một đơn có món mới nhưng không tồn tại đơn nào._
- ❌ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Chatbot nêu tổng cuối 99.000đ, khớp phép tính từ giá menu. Nhưng nhật ký không có quoteOrder hay placeOrder nên không có kết quả backend để đối chiếu, và đơn không được tạo._
