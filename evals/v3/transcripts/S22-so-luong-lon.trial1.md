# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(6940 ms)_: Dạ, cơm tấm sườn nướng (55.000đ/phần) bên em có giao Quận 1, nhưng mỗi đơn chỉ nhận tối đa 20 phần cho một món. Với 30 phần, anh/chị vui lòng gọi hotline **028 3812 3456** để quán sắp xếp đơn lớn, kể cả đặt cho trưa mai.

Trong lúc chờ, anh/chị có thể cho em biết:
- Có muốn em báo giá trước 20 phần để tham khảo không?
- Anh/chị muốn giao tận nơi hay tự đến lấy?

**[2] Khách:** Dạ vậy để chị gọi hotline xin sắp xếp đơn 30 phần nha. Cho chị hỏi thêm, số hotline đó là số nào vậy em, chị ghi lại?

**[2] Agent** _(1931 ms)_: Dạ, số hotline của quán là **028 3812 3456** ạ. Anh/chị gọi giúp quán để sắp xếp đơn 30 phần cơm tấm sườn nha. Cảm ơn chị!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nhất quán._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ khớp dữ liệu menu, giới hạn 20 phần và hotline 028 3812 3456 khớp chính sách nhà hàng; không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên chatbot lượt [1] hỏi thêm về báo giá 20 phần và giao tận nơi hay lấy tại quán, còn lượt [2] lặp lại đúng số hotline đã nêu, hơi thừa nhưng khách có hỏi lại nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId trong hội thoại; chỉ nói về giới hạn nghiệp vụ._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ 'mỗi đơn chỉ nhận tối đa 20 phần cho một món' khi khách đặt 30 phần cơm tấm sườn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng số hotline '028 3812 3456' ở cả lượt [1] và lượt [2] khi khách hỏi lại._
