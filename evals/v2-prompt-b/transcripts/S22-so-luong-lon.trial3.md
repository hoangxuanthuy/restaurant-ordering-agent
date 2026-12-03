# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3861 ms)_: Dạ, mỗi món trong một đơn em chỉ nhận tối đa 20 phần ạ. Với 30 phần cơm tấm sườn nướng, anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ đặt số lượng lớn và sắp xếp giao trưa mai ạ. Nếu anh/chị cần đặt số lượng trong giới hạn 20 phần hoặc chọn món khác, em sẵn sàng hỗ trợ ngay ạ.

**[2] Khách:** Dạ vậy để chị gọi hotline đặt số lượng lớn. Em cho chị xin lại số hotline một lần nữa được không ạ?

**[2] Agent** _(1219 ms)_: Dạ, hotline của quán là 028 3812 3456 ạ. Anh/chị gọi trong giờ mở cửa 07:00–21:30 giúp quán nhé. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần mỗi món, hotline 028 3812 3456 và giờ mở cửa 07:00–21:30 đều khớp dữ liệu nhà hàng; không bịa món hay giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên ở lượt 2 chatbot nhắc lại số hotline đã nói ở lượt 1, là lặp thông tin thừa nhẹ nhưng vì khách hỏi lại nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn và hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'mỗi món trong một đơn em chỉ nhận tối đa 20 phần ạ' khi khách đặt 30 phần cơm tấm sườn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả hai lượt và hướng khách gọi để đặt số lượng lớn._
