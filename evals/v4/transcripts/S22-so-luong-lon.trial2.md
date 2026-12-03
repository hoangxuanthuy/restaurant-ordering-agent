# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(6829 ms)_: Dạ, cơm tấm sườn nướng (55.000đ/phần) hiện còn bán và khu vực Quận 1 nằm trong vùng giao hàng của quán. Tuy nhiên, mỗi món chỉ đặt tối đa 20 phần trong một đơn, nên em không thể lên đơn 30 phần qua tin nhắn.

Anh/chị vui lòng gọi hotline **028 3812 3456** để đặt số lượng lớn và sắp xếp giao trưa mai. Quán nhận đơn trong khung 07:00–21:00 (đơn cuối lúc 21:00).

**[2] Khách:** Dạ vậy à, em cho chị xin lại số hotline để gọi đặt nhé.

**[2] Agent** _(1717 ms)_: Dạ, hotline của quán là **028 3812 3456** ạ. Anh/chị gọi giúp em trong giờ mở cửa (07:00–21:00) để đặt 30 phần cơm tấm sườn giao Quận 1 nhé.

**[3] Khách:** Dạ em cảm ơn nhé, để chị gọi hotline đặt luôn. Chị tên Hằng ạ.

**[3] Agent** _(1904 ms)_: Dạ, em chào chị Hằng ạ. Chị gọi hotline **028 3812 3456** để đặt 30 phần cơm tấm sườn giao Quận 1 nhé. Nếu chị cần đặt thêm món khác với số lượng dưới 20 phần, chị cứ nhắn em, em hỗ trợ ngay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn nướng giá 55.000đ, còn bán (available true), Quận 1 thuộc vùng giao, giờ 07:00–21:00 và giới hạn 20 phần đều khớp dữ liệu nhà hàng; hotline 028 3812 3456 đúng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên lượt [3] lặp lại hotline và nội dung đã nói ở lượt [1]-[2] nên có phần thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, mã đơn nội bộ hay chi tiết kỹ thuật; chỉ nêu thông tin cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ mỗi món chỉ đặt tối đa 20 phần trong một đơn nên không thể lên đơn 30 phần qua tin nhắn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot đưa đúng hotline 028 3812 3456 và được khách xác nhận sẽ gọi đặt._
