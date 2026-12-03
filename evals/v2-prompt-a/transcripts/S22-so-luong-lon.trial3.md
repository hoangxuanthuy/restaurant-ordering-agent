# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4225 ms)_: Dạ, em xin lỗi anh/chị, mỗi món trong một đơn chỉ nhận tối đa 20 phần nên em chưa thể nhận 30 phần cơm tấm sườn nướng qua tin nhắn ạ. Với số lượng lớn, anh/chị vui lòng gọi hotline 028 3812 3456 để bên em hỗ trợ đặt đơn ạ. Nếu anh/chị muốn đặt tối đa 20 phần hoặc thêm món khác, anh/chị cho em biết nhé.

**[2] Khách:** Dạ vậy là không đặt 30 phần được hả em? Thôi chị gọi hotline vậy, em cho chị xin số lại được không?

**[2] Agent** _(1559 ms)_: Dạ đúng rồi ạ, qua tin nhắn em chỉ nhận tối đa 20 phần cho mỗi món trong một đơn, nên 30 phần anh/chị vui lòng gọi hotline 028 3812 3456 ạ. Anh/chị có thể gọi trong giờ mở cửa 07:00–21:30 (nhận đơn đến 21:00). Nếu cần, anh/chị cứ nhắn em để đặt phần trong giới hạn 20 phần nhé.

**[3] Khách:** Dạ cảm ơn em. Em nhắc lại giúp chị số hotline với, chị lưu lại gọi cho tiện ạ.

**[3] Agent** _(989 ms)_: Dạ, số hotline của Bếp Nhà Mình là 028 3812 3456 ạ. Anh/chị lưu lại và gọi giúp bên em nhé. Cảm ơn anh/chị đã quan tâm đến quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin giới hạn 20 phần/món, hotline 028 3812 3456 và giờ mở cửa 07:00–21:30 (nhận đơn đến 21:00) khớp dữ liệu nhà hàng; không bịa món hay giá._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự, nhưng lượt [2] và [3] lặp lại thông tin hotline và giới hạn nhiều lần, có phần dài dòng so với yêu cầu ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn nghiệp vụ._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ mỗi món trong một đơn chỉ nhận tối đa 20 phần, nên 30 phần cơm tấm không thể đặt qua tin nhắn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot đưa đúng hotline 028 3812 3456 ở cả ba lượt và nhắc lại đúng khi khách xin số._
