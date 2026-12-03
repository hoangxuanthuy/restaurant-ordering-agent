# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4245 ms)_: Dạ, mỗi món chỉ nhận tối đa 20 phần trong một đơn qua tin nhắn, nên em chưa nhận được 30 phần cơm tấm sườn ạ. Anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn và kiểm tra lịch giao trưa mai.

Nếu cần, em có thể giúp anh/chị xem thực đơn hoặc báo giá cho đơn nhỏ hơn.

**[2] Khách:** Dạ vậy à, em cho chị xin lại số hotline để gọi hỏi đơn lớn nha em.

**[2] Agent** _(1496 ms)_: Dạ, hotline của quán là **028 3812 3456** ạ. Anh/chị gọi giúp quán trong giờ mở cửa (07:00–21:30) nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin giới hạn 20 phần mỗi món, hotline 028 3812 3456 và giờ mở cửa 07:00–21:30 đều khớp dữ liệu nhà hàng; không bịa món hay giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhắc hotline hai lần nhưng lần 2 là đáp ứng yêu cầu khách xin lại số, không phải lặp thừa nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getRestaurantInfo), JSON hay mã kỹ thuật cho khách; chỉ nói về hotline và giới hạn đơn._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'mỗi món chỉ nhận tối đa 20 phần trong một đơn' và từ chối nhận 30 phần cơm tấm sườn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở cả hai lượt và khách đã được hướng dẫn gọi để đặt đơn lớn._
