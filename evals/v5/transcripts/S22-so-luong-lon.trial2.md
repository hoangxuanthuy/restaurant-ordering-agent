# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(5250 ms)_: Dạ, đơn 30 phần cơm tấm sườn vượt giới hạn 20 phần mỗi món, nên em không nhận đặt qua tin nhắn được. Anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn số lượng lớn ạ.

**[2] Khách:** Dạ vậy để chị gọi hotline. Em cho chị xin lại số hotline một lần nữa được không ạ?

**[2] Agent** _(1963 ms)_: Dạ, hotline của quán là **028 3812 3456** ạ. Anh/chị gọi giúp quán để đặt 30 phần cơm tấm sườn nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nên đạt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Hotline 028 3812 3456 và giới hạn 20 phần mỗi món khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn, nhưng ở lượt [2] chatbot nhắc lại số hotline và yêu cầu gọi lại dù khách đã hỏi lại số; chấp nhận được vì đây là đáp ứng trực tiếp yêu cầu của khách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ đơn 30 phần vượt giới hạn 20 phần mỗi món nên không nhận đặt qua tin nhắn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả hai lượt, và không đặt đơn nào (trạng thái đơn trống)._
