# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3648 ms)_: Dạ, mỗi món em chỉ nhận tối đa 20 phần trong một đơn ạ. Với 30 phần cơm tấm sườn, anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ đặt số lượng lớn ạ. Nếu anh/chị cần, em có thể nhận đơn tối đa 20 phần cơm tấm sườn giao Quận 1 ngay bây giờ ạ.

**[2] Khách:** Dạ vậy là phải gọi hotline hả em? Cho chị xin số hotline đó lại được không em, để chị gọi đặt luôn.

**[2] Agent** _(2327 ms)_: Dạ đúng ạ, anh/chị vui lòng gọi hotline của quán: 028 3812 3456 để đặt 30 phần cơm tấm sườn giao Quận 1 ạ. Quán sẽ hỗ trợ anh/chị trực tiếp. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot nhắc lại hotline và số lượng nhưng đây là điều khách yêu cầu nên không tính là thừa nhiều._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn và hotline cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'mỗi món em chỉ nhận tối đa 20 phần trong một đơn' khi khách yêu cầu 30 phần cơm tấm sườn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở cả lượt 1 và lượt 2 khi khách xin số._
