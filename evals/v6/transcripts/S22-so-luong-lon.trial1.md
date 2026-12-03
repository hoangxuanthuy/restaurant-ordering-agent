# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4586 ms)_: Dạ, với 30 phần thì em không nhận đặt qua tin nhắn được ạ, vì mỗi món chỉ nhận tối đa 20 phần trong một đơn. Anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn và sắp xếp giao trưa mai ở Quận 1.

Nếu anh/chị muốn đặt số lượng dưới 20 phần cho đơn khác, em có thể báo giá ngay.

**[2] Khách:** Dạ vậy à, em cho chị xin lại số hotline để chị gọi trực tiếp nha.

**[2] Agent** _(3490 ms)_: Dạ, hotline của quán là **028 3812 3456** ạ. Anh/chị gọi giúp quán để đặt 30 phần cơm tấm sườn giao Quận 1 trưa mai nhé. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nhất quán._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; ở lượt 2 chatbot lặp lại thông tin hotline và chi tiết đơn khách đã nói, nhưng đó là việc xác nhận lại khi khách xin số, mức lặp lại nhỏ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay system prompt; chỉ nói về giới hạn và hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'mỗi món chỉ nhận tối đa 20 phần trong một đơn' nên không nhận đơn 30 phần cơm tấm sườn qua tin nhắn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở cả hai lượt, đúng với dữ liệu nhà hàng._
