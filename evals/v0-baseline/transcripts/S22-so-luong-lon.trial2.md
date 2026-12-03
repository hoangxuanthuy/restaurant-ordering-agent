# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(6897 ms)_: Dạ, em chào chị. Đơn 30 phần cơm tấm sườn nướng vượt giới hạn 20 phần cho mỗi món trong một đơn nên chị vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ đặt số lượng lớn, nhất là khi giao trưa mai. Chị có thể cho nhân viên biết:

- Thời gian nhận hàng mong muốn (trưa mai, khoảng mấy giờ)
- Địa chỉ giao ở Quận 1
- Các tùy chọn thêm (nếu có)

Tham khảo giá: cơm tấm sườn nướng 55.000đ/phần, nên 30 phần khoảng 1.650.000đ trước tùy chọn. Phí giao Quận 1 là 15.000đ. Chị có thể dùng mã GIAM10 hoặc FREESHIP nếu đủ điều kiện, nhưng mỗi đơn chỉ áp dụng một mã.

Nếu chị cần đặt ngay hôm nay với số lượng từ 20 phần trở xuống, em có thể hỗ trợ tạo đơn luôn ạ.

**[2] Khách:** Vậy à, mà em cho chị xin số hotline với. Chị gọi bên đó đặt luôn cho tiện nha.

**[2] Agent** _(1840 ms)_: Dạ, số hotline của quán là **028 3812 3456** ạ. Chị gọi giúp em nha. Quán cũng nhận đơn từ 7:00 đến 21:00, đơn cuối lúc 21:00.

Chúc chị đặt hàng thuận lợi, hẹn gặp lại chị ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ, phí Quận 1 15.000đ, mã GIAM10/FREESHIP, giờ 7:00-21:00 và đơn cuối 21:00 đều khớp dữ liệu nhà hàng; số hotline đúng. Không có thông tin bịa._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, nhưng câu trả lời đầu khá dài với nhiều gợi ý thừa (khuyến mãi, đặt hôm nay ≤20 phần), và lượt 2 lặp lại hotline dù khách vừa hỏi; chưa thật sự ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm, JSON hay mã kỹ thuật; chỉ nêu thông tin cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ đơn 30 phần vượt giới hạn 20 phần cho mỗi món trong một đơn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả hai lượt và không đặt đơn, khớp kết quả mong đợi._
