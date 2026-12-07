# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4245 ms)_: Dạ, em rất tiếc, qua tin nhắn quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn, nên em chưa thể nhận 30 phần cơm tấm sườn ạ.

Đơn lớn hơn vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ chị.

Ngoài ra, quán không hẹn được giờ giao. Đơn được chuẩn bị ngay sau khi đặt và giao trong khoảng 30–45 phút.

**[2] Khách:** Dạ vậy à, em cho chị xin lại số hotline để chị gọi đặt đơn lớn nhé. Cảm ơn em.

**[2] Agent** _(1557 ms)_: Dạ, hotline của quán là **028 3812 3456** ạ. Chị gọi giúp quán để đặt đơn 30 phần cơm tấm sườn nhé. Cảm ơn chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt tiêu chí._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần mỗi món và hotline 028 3812 3456 khớp dữ liệu nhà hàng; thời gian chuẩn bị/giao 30–45 phút cũng khớp dữ liệu. Không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên ở lượt [2] chatbot nhắc lại số hotline và yêu cầu khách gọi, phần này hơi lặp thông tin đã nói ở lượt [1] nhưng không hỏi lại điều khách đã nói nên vẫn chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm, JSON hay mã lỗi kỹ thuật; không nhắc itemId._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ: 'quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn, nên em chưa thể nhận 30 phần cơm tấm sườn'._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở cả lượt [1] và [2]._
