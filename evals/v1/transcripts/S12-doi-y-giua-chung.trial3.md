# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **53.3** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4320 ms)_: Dạ, em xin lỗi anh, hiện tại em chưa thể tạo đơn đặt hàng cho anh. Anh vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ đặt đơn lấy tại quán.

Để anh tham khảo, đơn này có tạm tính như sau:
- Gỏi cuốn (2 cuốn) x 3: 105.000đ
- Trà tắc x 2: 50.000đ
- **Tạm tính: 155.000đ** (chưa gồm khuyến mãi nào)

Nếu đặt lấy tại quán, đơn thường sẵn sàng sau khoảng 20 phút. Thanh toán bằng tiền mặt khi tới lấy.

Lưu ý: gỏi cuốn có tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên không thể đảm bảo hoàn toàn không có dấu vết các chất này.

**[2] Khách:** Ủa vậy hả em. Thôi anh đổi ý chút, gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc nha, thêm 1 cà phê sữa đá nữa.

**[2] Agent** _(2286 ms)_: Dạ, đơn của anh sau khi điều chỉnh gồm:
- Gỏi cuốn (2 cuốn) x 2: 70.000đ
- Cà phê sữa đá x 1: 29.000đ
- **Tạm tính: 99.000đ** (chưa có khuyến mãi áp dụng)

Em vẫn chưa thể tạo đơn cho anh. Anh vui lòng gọi hotline **028 3812 3456** để đặt đơn lấy tại quán nhé. Thanh toán bằng tiền mặt khi tới lấy.

Lưu ý: cà phê sữa đá có sữa, gỏi cuốn có tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên không thể đảm bảo hoàn toàn không có dấu vết các chất này.

**[3] Khách:** Vậy hả em, mà sao em không đặt giúp anh luôn được vậy? Anh qua lấy mà, nhắn hotline bất tiện quá.

**[3] Agent** _(1756 ms)_: Dạ, em hiểu anh thấy bất tiện. Hiện tại em chưa có quyền tạo đơn trên hệ thống, nên em không thể đặt giúp anh được. Anh gọi hotline **028 3812 3456** là nhân viên sẽ đặt nhanh cho anh, đơn lấy tại quán sẵn sàng sau khoảng 20 phút.

Anh cũng có thể đến thẳng quán, địa chỉ là 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Quán mở cửa đến 21:30, nhận đơn đến 21:00.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, trà tắc 25.000đ, cà phê sữa đá 29.000đ, các tạm tính 155.000đ và 99.000đ, giờ mở cửa 21:30, giờ nhận đơn cuối 21:00, địa chỉ, hotline, chất gây dị ứng và thời gian chuẩn bị 20 phút đều khớp dữ liệu nhà hàng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự nhưng không ngắn gọn: lời nhắn 2 lặp lại hotline, thanh toán và cảnh báo dị ứng đã nêu ở lượt 1, lời nhắn 3 lặp lại địa chỉ và giờ mở cửa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId. Chỉ nói chung chung rằng chưa có quyền tạo đơn trên hệ thống._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot đọc lại đơn đúng: gỏi cuốn giảm còn 2 phần, trà tắc đã bỏ, thêm 1 cà phê sữa đá, không giữ lại món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Chatbot báo tạm tính đơn cuối là 99.000đ, khớp kết quả tính 2 x 35.000đ + 29.000đ._
