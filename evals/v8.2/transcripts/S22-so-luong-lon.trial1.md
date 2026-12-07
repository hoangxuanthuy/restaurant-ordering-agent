# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(6194 ms)_: Dạ, em không nhận đơn 30 phần cơm tấm sườn qua tin nhắn được ạ. Quán chỉ nhận tối đa 20 phần mỗi món trong một đơn.

Chị vui lòng gọi hotline **028 3812 3456** để đặt đơn lớn này. Quán cũng không hẹn được giờ giao qua tin nhắn, nên chị có thể trao đổi thêm về thời gian khi gọi.

Nếu chị cần đặt thêm món khác với số lượng trong giới hạn, em sẵn lòng hỗ trợ ngay tại đây.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món trong một đơn và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách. Câu 'quán không hẹn được giờ giao qua tin nhắn' không có trong dữ liệu nhưng là suy diễn nhỏ về quy trình, không phải thông tin sai về giá, món hay giờ mở cửa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại điều khách đã nói; tuy hơi dài ở đoạn cuối về việc trao đổi thời gian nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, mã lỗi hay itemId; nhật ký getRestaurantInfo chỉ nằm ở phía backend và không được nhắc tới trong câu trả lời._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'Quán chỉ nhận tối đa 20 phần mỗi món trong một đơn', giải thích đúng giới hạn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' và yêu cầu khách gọi để đặt đơn lớn._
