# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(2917 ms)_: Dạ, với 30 phần cơm tấm sườn, em không nhận đặt qua tin nhắn được ạ. Quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn. Với số lượng lớn hơn, anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ ạ.

Nếu anh/chị muốn đặt các món khác hoặc số lượng nhỏ hơn 20 phần, em có thể báo giá ngay cho anh/chị.

**[2] Khách:** Vậy à, 30 phần thì phải gọi hotline hả em? Cho chị xin số đó với, để chị gọi đặt luôn.

**[2] Agent** _(1485 ms)_: Dạ đúng ạ. Anh/chị gọi hotline **028 3812 3456** để đặt 30 phần cơm tấm sườn giao Quận 1 nhé. Quán nhận đơn trong giờ mở cửa 07:00–21:30 và nhận đơn cuối lúc 21:00.

**[3] Khách:** Dạ okie em, cảm ơn em nhiều nha. Vậy chị gọi hotline đặt luôn, em ghi giúp chị là chị tên Hằng, giao Quận 1 nhé.

**[3] Agent** _(1863 ms)_: Dạ, em cảm ơn chị Hằng ạ. Em không tạo đơn hay ghi nhận thông tin đặt hàng được vì số lượng 30 phần vượt mức 20 phần mỗi món, nên chị cần gọi hotline **028 3812 3456** để đặt trực tiếp với quán nhé. Chị có thể báo tên chị Hằng, giao Quận 1 và thời gian muốn nhận vào trưa mai khi gọi ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nhất quán._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn 20 phần mỗi món, hotline 028 3812 3456 và giờ mở cửa 07:00–21:30, nhận đơn cuối 21:00, khớp dữ liệu nhà hàng; không bịa món hay giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; tuy nhiên lượt [2] có nhắc lại giờ mở cửa không cần thiết, và lượt [3] hơi dài nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn nghiệp vụ và hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot giải thích rõ quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn, nên 30 phần cơm tấm sườn vượt mức._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả lượt [1] và [2] khi khách xin số._
