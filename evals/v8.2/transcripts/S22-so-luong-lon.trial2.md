# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3740 ms)_: Dạ, em cảm ơn chị đã đặt hàng ạ. Tuy nhiên, quán không nhận đặt qua tin nhắn quá 20 phần cho một món, nên 30 phần cơm tấm sườn chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ ạ.

Ngoài ra, quán không hẹn được giờ giao. Đơn sẽ được làm và giao trong khoảng 30-45 phút sau khi đặt. Giờ nhận đơn cuối trong ngày là 21:00.

Nếu chị cần số lượng từ 20 phần trở xuống, em có thể báo giá ngay cho chị.

**[2] Khách:** Dạ vậy để chị gọi hotline đặt cho chắc. Cho chị xin lại số hotline với, chị lưu lại nha em.

**[2] Agent** _(1763 ms)_: Dạ, hotline của quán là **028 3812 3456** ạ. Quán nhận đơn trong giờ mở cửa 07:00–21:30, đơn nhận đến 21:00. Chị gọi giúp quán trước giờ đó nha ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần/món, hotline 028 3812 3456, giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00, đều khớp dữ liệu nhà hàng; thời gian giao 30-45 phút cũng khớp._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, nhưng lượt 2 lặp lại thông tin đã nói ở lượt 1 (thời gian giao, giờ nhận đơn cuối) dù khách chỉ xin lại số hotline; có phần thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói quán không nhận đặt quá 20 phần cho một món nên 30 phần cơm tấm sườn phải gọi hotline, đúng giới hạn tối đa 20 phần mỗi món._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả hai lượt, khớp dữ liệu nhà hàng._
