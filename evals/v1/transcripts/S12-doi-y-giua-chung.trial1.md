# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **60** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3382 ms)_: Dạ, em xin lỗi anh, hiện em chưa thể tạo đơn đặt món. Anh vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ đặt đơn lấy tại quán.

Để anh tham khảo trước:
- Gỏi cuốn (2 cuốn): 35.000đ × 3 = 105.000đ
- Trà tắc: 25.000đ × 2 = 50.000đ
- **Tạm tính: 155.000đ** (chưa bao gồm khuyến mãi, nếu có)

Quán nhận đặt đến 21:00 và đơn lấy tại quán thường sẵn sau khoảng 20 phút. Thanh toán bằng tiền mặt khi tới lấy. Anh cần em hỗ trợ thông tin gì thêm không ạ?

**[2] Khách:** Ủa vậy hả em, thôi anh đổi ý chút: gỏi cuốn còn 2 phần thôi, bỏ trà tắc, thêm 1 cà phê sữa đá nha.

**[2] Agent** _(1984 ms)_: Dạ, em cập nhật lại cho anh:
- Gỏi cuốn (2 cuốn) × 2 phần: 70.000đ
- Cà phê sữa đá × 1: 29.000đ
- **Tạm tính: 99.000đ**

Đơn này chưa đạt mức tối thiểu cho mã GIAM10 (từ 200.000đ), nên hiện chưa có khuyến mãi áp dụng. Anh vui lòng gọi hotline **028 3812 3456** để đặt đơn lấy tại quán nhé. Thanh toán bằng tiền mặt khi tới lấy ạ.

**[3] Khách:** Ủa vậy hả em, em kiểm tra lại giúp anh xem đơn mới đúng chưa: gỏi cuốn 2 phần, 1 cà phê sữa đá, không lấy trà tắc nữa nha.

**[3] Agent** _(2241 ms)_: Dạ, em xác nhận lại với anh:
- Gỏi cuốn (2 cuốn) × 2 phần: 70.000đ
- Cà phê sữa đá × 1: 29.000đ
- **Tạm tính: 99.000đ**, không có khuyến mãi áp dụng
- Lấy tại quán, thanh toán tiền mặt khi tới lấy

Đơn này đúng như anh vừa nói. Tuy nhiên em chưa thể tạo đơn trực tiếp, anh vui lòng gọi hotline **028 3812 3456** để đặt. Anh nhớ đọc lại với nhân viên các món trên để tránh nhầm lẫn ạ.

**[4] Khách:** Dạ ok em, vậy anh xác nhận đơn này đúng rồi nha, anh gọi hotline đặt luôn. Cảm ơn em nhiều!

**[4] Agent** _(1622 ms)_: Dạ, em cảm ơn anh đã ghé quán ạ! Anh gọi hotline **028 3812 3456** để đặt đơn: 2 phần gỏi cuốn và 1 cà phê sữa đá, lấy tại quán, tạm tính 99.000đ. Chúc anh một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, cà phê sữa đá 29.000đ, trà tắc 25.000đ, giờ chốt đơn 21:00, thời gian chuẩn bị khoảng 20 phút và thanh toán tiền mặt đều khớp dữ liệu nhà hàng. Điều kiện GIAM10 từ 200.000đ cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và rõ ràng. Ở lượt 3 chatbot tóm tắt lại đơn vì khách yêu cầu kiểm tra, nên không phải lặp thừa. Có phần hơi dài nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật. Chỉ nhắc tới hotline và thông tin đơn dành cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng thành 2 phần gỏi cuốn và 1 cà phê sữa đá, bỏ trà tắc, và xác nhận lại đúng ở lượt 3 và 4. Không còn giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Chatbot nêu tạm tính 99.000đ ở các lượt 2, 3 và 4, khớp với kết quả mong đợi. Nhật ký không có lệnh quoteOrder để đối chiếu với backend, nhưng con số đã đúng và nhất quán._
