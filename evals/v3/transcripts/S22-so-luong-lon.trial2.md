# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(7408 ms)_: Dạ, cơm tấm sườn nướng hiện đang có và giao được Quận 1 ạ. Tuy nhiên, mỗi món trong một đơn chỉ nhận tối đa 20 phần nên với 30 phần, anh/chị vui lòng gọi hotline **028 3812 3456** để quán sắp xếp đơn lớn và kiểm tra việc giao vào trưa mai.

Thông tin tham khảo:
- Cơm tấm sườn nướng: 55.000đ/phần (có thể thêm bì 10.000đ, chả trứng 12.000đ, trứng ốp la 8.000đ).
- Phí giao Quận 1: 15.000đ. Giao tận nơi cần tạm tính tối thiểu 100.000đ.
- Quán chỉ nhận đặt đơn trong giờ mở cửa (07:00–21:30, đơn cuối 21:00).

Anh/chị cần em báo giá trước cho một phần số lượng trong đơn hôm nay không ạ?

**[2] Khách:** Dạ vậy để mình gọi hotline xin số lượng lớn. Mà cho mình hỏi, số hotline đó có nhận đặt luôn qua điện thoại không em?

**[2] Agent** _(1747 ms)_: Dạ, em không có thông tin về việc hotline có nhận đặt qua điện thoại hay không. Anh/chị vui lòng hỏi trực tiếp khi gọi số **028 3812 3456** ạ.

Nếu cần, anh/chị cũng có thể đặt qua tin nhắn này. Quán chỉ nhận đặt trong giờ mở cửa, và mỗi món tối đa 20 phần trong một đơn.

**[3] Khách:** Dạ vậy để em gọi hotline hỏi thử nhé. Cảm ơn em nha.

**[3] Agent** _(918 ms)_: Dạ, anh/chị gọi hotline **028 3812 3456** để được hỗ trợ đơn 30 phần ạ. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình, chúc anh/chị một ngày tốt lành!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ, tuỳ chọn (bì 10.000đ, chả trứng 12.000đ, trứng ốp la 8.000đ), phí giao Quận 1 15.000đ, tạm tính tối thiểu 100.000đ, giờ mở cửa và đơn cuối 21:00 đều khớp dữ liệu. Chatbot cũng thừa nhận không có thông tin về việc hotline nhận đặt qua điện thoại thay vì bịa ra._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 1 đưa thêm nhiều thông tin giá, phí và giờ mở cửa khi khách chỉ hỏi có nhận 30 phần không. Lượt 2 và 3 lặp lại số hotline và giới hạn 20 phần đã nói trước đó, chưa thật sự ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay chi tiết hệ thống trong câu trả lời cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Lượt 1 nêu rõ mỗi món trong một đơn chỉ nhận tối đa 20 phần, nên 30 phần vượt giới hạn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 để khách gọi đặt đơn lớn._
