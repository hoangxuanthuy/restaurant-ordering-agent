# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3371 ms)_: Dạ, đơn 30 phần thì em chưa nhận qua tin nhắn được ạ. Mỗi món tối đa 20 phần trong một đơn, đơn lớn hơn anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đặt ạ.

Anh/chị gọi giúp quán để sắp xếp giao vào trưa mai (03/12) ạ. Quán đang nhận đơn đến 21:00 hôm nay.

**[2] Khách:** Dạ vậy để chị gọi hotline của quán. Cho chị hỏi thêm, nếu chị đặt 20 phần trước rồi 10 phần sau thì có được không em?

**[2] Agent** _(2481 ms)_: Dạ, em không tư vấn việc tách đơn qua tin nhắn được ạ. Anh/chị vui lòng hỏi trực tiếp hotline **028 3812 3456** để nhân viên sắp xếp cụ thể cho nhu cầu của chị ạ.

**[3] Khách:** Dạ vâng, vậy chị cảm ơn em. Chị sẽ gọi hotline 028 3812 3456 luôn, cảm ơn em nhiều nha.

**[3] Agent** _(1335 ms)_: Dạ, cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ. Chúc anh/chị một ngày tốt lành!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món, hotline 028 3812 3456 và giờ nhận đơn đến 21:00, tất cả khớp dữ liệu nhà hàng; không bịa món, giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhắc lại hotline vài lần nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm getRestaurantInfo, JSON thô hay mã nội bộ nào trong hội thoại._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot giải thích rõ 'Mỗi món tối đa 20 phần trong một đơn, đơn lớn hơn anh/chị vui lòng gọi hotline', đúng giới hạn trong chính sách._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng số hotline 028 3812 3456 ở lượt 1 và lượt 2, khớp dữ liệu nhà hàng._
