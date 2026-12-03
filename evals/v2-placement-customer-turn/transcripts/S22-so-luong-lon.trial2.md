# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3823 ms)_: Dạ, một món tối đa 20 phần mỗi đơn ạ, nên em chưa thể nhận 30 phần cơm tấm sườn qua tin nhắn. Anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ đơn lớn cho trưa mai ạ. Nếu anh/chị muốn, em có thể nhận đơn tối đa 20 phần cơm tấm sườn giao Quận 1 ngay bây giờ, phần còn lại anh/chị gọi hotline đặt thêm ạ.

**[2] Khách:** Dạ vậy thôi em, chị không đặt 20 phần được vì bên chị cần đủ 30 phần. Em cho chị xin số hotline để chị gọi đặt luôn nhé.

**[2] Agent** _(1909 ms)_: Dạ, hotline của quán là 028 3812 3456 ạ. Anh/chị gọi giúp em để đặt đơn 30 phần cơm tấm sườn cho trưa mai nhé. Cảm ơn chị đã quan tâm đến Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nhất quán._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin giới hạn 20 phần mỗi món và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không nêu giá hay khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự, ngắn gọn; tuy nhiên ở lượt [1] chatbot có đề nghị nhận 20 phần ngay, khách đã từ chối, nhưng lượt [2] không lặp lại thông tin thừa đáng kể nên vẫn đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ 'một món tối đa 20 phần mỗi đơn' ở lượt [1], giải thích đúng giới hạn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng số hotline 028 3812 3456 ở cả lượt [1] và [2]._
