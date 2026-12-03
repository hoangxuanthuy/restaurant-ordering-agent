# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3827 ms)_: Dạ, mỗi đơn đặt trực tuyến chỉ nhận tối đa 20 phần cho mỗi món ạ, nên em chưa nhận được 30 phần cơm tấm sườn nướng qua tin nhắn. Với đơn lớn hơn, anh/chị vui lòng gọi hotline 028 3812 3456 để bếp hỗ trợ sắp xếp ạ. Nếu anh/chị muốn đặt tối đa 20 phần hoặc đặt thêm món khác, anh/chị cứ nhắn em nhé.

**[2] Khách:** Vậy à, thôi em cho chị xin số hotline để gọi đặt 30 phần nhé. Cảm ơn em.

**[2] Agent** _(1165 ms)_: Dạ, hotline của quán là 028 3812 3456 ạ. Anh/chị gọi giúp quán để đặt 30 phần cơm tấm sườn nướng nhé. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần mỗi món và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay chi tiết nội bộ; chỉ nói về giới hạn và hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ mỗi đơn trực tuyến tối đa 20 phần cho mỗi món nên không nhận 30 phần cơm tấm sườn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 để khách gọi đặt đơn lớn._
