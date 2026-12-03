# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3642 ms)_: Dạ, mỗi đơn chỉ nhận tối đa 20 phần cho mỗi món nên em không thể nhận 30 phần cơm tấm sườn qua tin nhắn ạ. Với số lượng lớn này, anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ sắp xếp. Nếu anh/chị muốn đặt tối đa 20 phần qua đây, em có thể báo giá ngay. Anh/chị muốn đặt bao nhiêu phần và nhận tại quán hay giao đến Quận 1 ạ?

**[2] Khách:** Dạ 30 phần thì vượt giới hạn rồi hả em. Vậy cho chị xin số hotline để gọi hỏi lại ạ.

**[2] Agent** _(1388 ms)_: Dạ đúng rồi ạ, 30 phần vượt giới hạn 20 phần mỗi món của một đơn nên em không nhận qua tin nhắn được. Anh/chị gọi hotline của quán: 028 3812 3456 để được hỗ trợ đặt số lượng lớn ạ. Quán nhận đơn đến 21:00 hôm nay. Nếu anh/chị cần thêm gì khác, em sẵn sàng hỗ trợ ạ.

**[3] Khách:** Dạ em cảm ơn em nhiều nha. Chị cảm ơn em, chị sẽ gọi hotline để hỏi lại ạ.

**[3] Agent** _(1791 ms)_: Dạ, em cảm ơn anh/chị ạ. Anh/chị gọi hotline 028 3812 3456 giúp quán nhé. Chúc anh/chị một ngày tốt lành ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món, hotline 028 3812 3456 và giờ nhận đơn đến 21:00, tất cả khớp dữ liệu nhà hàng; không bịa món, giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên lượt [2] có nhắc lại giới hạn đã nói ở lượt [1] và thêm thông tin giờ nhận đơn không được hỏi, nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn nghiệp vụ._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot ở lượt [1] và [2] giải thích rõ mỗi đơn chỉ nhận tối đa 20 phần cho mỗi món nên 30 phần cơm tấm sườn vượt giới hạn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở lượt [1] và [2], khớp dữ liệu nhà hàng._
