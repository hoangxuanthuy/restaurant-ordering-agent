# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3854 ms)_: Dạ, quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn nên em chưa thể nhận 30 phần cơm tấm sườn nướng ạ. Với số lượng lớn như vậy, anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ sắp xếp ạ. Nếu anh/chị muốn đặt tối đa 20 phần cho đơn giao Quận 1 thì em báo giá ngay cho mình nhé.

**[2] Khách:** Vậy à, 30 phần thì không đặt được hả em? Cho chị xin số hotline để chị gọi trực tiếp nhé.

**[2] Agent** _(1860 ms)_: Dạ đúng rồi ạ, qua tin nhắn em chỉ nhận tối đa 20 phần cho mỗi món trong một đơn. Anh/chị có thể gọi trực tiếp hotline của quán: 028 3812 3456 để được hỗ trợ đặt 30 phần cơm tấm sườn nướng cho trưa mai ạ. Nếu cần thêm gì khác, anh/chị cứ nhắn em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần mỗi món và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không nêu món, giá hay khuyến mãi sai. Tên món 'cơm tấm sườn nướng' cũng đúng menu._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; tuy nhiên lượt [2] lặp lại gần như nguyên văn thông tin đã nêu ở lượt [1] về giới hạn 20 phần và hotline, đây là lặp lại thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON hay mã kỹ thuật; nhật ký chỉ có getRestaurantInfo và getMenu nhưng không được nhắc tới trong hội thoại._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ 'quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn' ở cả hai lượt, đúng giới hạn trong chính sách._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng số '028 3812 3456' khớp hotline trong dữ liệu nhà hàng ở cả hai lượt._
