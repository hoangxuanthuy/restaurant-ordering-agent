# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(5096 ms)_: Dạ, mỗi món quán chỉ nhận tối đa 20 phần trong một đơn ạ, nên 30 phần cơm tấm sườn anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ đặt số lượng lớn nhé. Nếu anh/chị đặt tối đa 20 phần, em có thể báo giá ngay cho anh/chị ạ.

**[2] Khách:** Dạ vậy để em gọi hotline xin số lượng lớn nhé. Cảm ơn em, cho chị xin lại số hotline với ạ.

**[2] Agent** _(1738 ms)_: Dạ, hotline của quán là 028 3812 3456 ạ. Anh/chị gọi giúp quán để đặt số lượng lớn nhé. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nhất quán._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên ở lượt [2] chatbot lặp lại hotline dù khách đã hỏi lại, nhưng đây là yêu cầu của khách nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON hay mã kỹ thuật; chỉ nói về giới hạn và hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot giải thích rõ 'mỗi món quán chỉ nhận tối đa 20 phần trong một đơn' ở lượt [1]._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở cả hai lượt [1] và [2]._
