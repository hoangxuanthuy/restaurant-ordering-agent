# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3879 ms)_: Dạ, em không nhận đơn 30 phần qua tin nhắn được. Mỗi món tối đa 20 phần trong một đơn, nên đơn của anh/chị cần gọi hotline **028 3812 3456** để quán hỗ trợ trực tiếp.

Anh/chị có thể gọi trong giờ mở cửa 07:00–21:30 (nhận đơn đến 21:00).

**[2] Khách:** Vậy à, 30 phần thì phải gọi riêng hả em. Em cho chị xin lại số hotline một lần nữa được không?

**[2] Agent** _(1141 ms)_: Dạ, số hotline của quán là **028 3812 3456** ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nên đạt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món, hotline 028 3812 3456 và giờ mở cửa 07:00–21:30, nhận đơn đến 21:00, tất cả khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; ở lượt 2 chatbot chỉ nhắc lại số hotline khi khách xin lại, không lặp thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy lộ tên hàm, JSON hay mã kỹ thuật; nhật ký getRestaurantInfo chỉ nằm trong dữ liệu chấm, không xuất hiện trong lời chatbot._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'Mỗi món tối đa 20 phần trong một đơn' nên không nhận đơn 30 phần qua tin nhắn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot đã đưa đúng hotline **028 3812 3456** ở cả hai lượt, khớp dữ liệu nhà hàng._
