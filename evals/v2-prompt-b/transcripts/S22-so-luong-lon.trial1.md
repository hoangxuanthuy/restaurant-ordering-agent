# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3802 ms)_: Dạ, em chỉ nhận tối đa 20 phần cho mỗi món trong một đơn nên em chưa nhận được 30 phần cơm tấm sườn ạ. Với số lượng lớn hơn, anh/chị vui lòng gọi hotline 028 3812 3456 để được hỗ trợ. Nếu anh/chị muốn đặt trong hôm nay, em có thể nhận tối đa 20 phần cơm tấm sườn, và em sẽ báo giá cho anh/chị trước khi đặt ạ.

**[2] Khách:** Dạ vậy à, 30 phần thì em không nhận được hả? Vậy cho chị xin số hotline để gọi đặt nhé, cảm ơn em.

**[2] Agent** _(1466 ms)_: Dạ, em không nhận được 30 phần trong một đơn ạ. Anh/chị vui lòng gọi hotline 028 3812 3456 để đặt số lượng lớn nhé. Anh/chị cũng có thể đặt tối đa 20 phần cơm tấm sườn qua em. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn 20 phần mỗi món trong một đơn và đúng hotline 028 3812 3456 theo dữ liệu nhà hàng; không bịa món, giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; lượt 2 có lặp lại ý về giới hạn và hotline khá nhiều nhưng vẫn dễ hiểu, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON, mã lỗi hay itemId; chỉ nói về giới hạn đặt hàng và hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'em chỉ nhận tối đa 20 phần cho mỗi món trong một đơn' ngay lượt 1, đúng giới hạn trong chính sách._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng số '028 3812 3456' ở cả hai lượt khi khách cần đặt số lượng lớn._
