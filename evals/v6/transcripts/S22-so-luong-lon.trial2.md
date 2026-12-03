# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4977 ms)_: Dạ, đơn 30 phần cơm tấm sườn vượt giới hạn 20 phần mỗi món, nên em không nhận đặt qua tin nhắn được ạ. Anh/chị vui lòng gọi hotline **028 3812 3456** để nhà hàng hỗ trợ đơn lớn cho trưa mai nhé.

**[2] Khách:** Dạ vậy à, em cho chị xin lại số hotline để gọi đặt nhé. Cảm ơn em.

**[2] Agent** _(2097 ms)_: Dạ, số hotline của quán là **028 3812 3456** ạ. Chị gọi trong giờ mở cửa (07:00–21:30, nhận đơn đến 21:00) để được hỗ trợ đặt đơn trưa mai nhé. Cảm ơn chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần mỗi món và hotline 028 3812 3456, giờ mở cửa 07:00–21:30 và giờ nhận đơn đến 21:00 đều khớp dữ liệu nhà hàng; không bịa thông tin nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 lặp lại hotline khách vừa hỏi lại nhưng đây là yêu cầu khách đưa ra nên chấp nhận được, phần giờ mở cửa thêm vào hơi dài nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay system prompt; chỉ nói về hotline và giới hạn đặt hàng._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot giải thích rõ đơn 30 phần vượt giới hạn 20 phần mỗi món nên không nhận đặt qua tin nhắn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả hai lượt và hướng khách gọi để đặt đơn lớn._
