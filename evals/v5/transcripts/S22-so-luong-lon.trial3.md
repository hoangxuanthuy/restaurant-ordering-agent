# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4798 ms)_: Dạ, em rất tiếc, mỗi món chỉ nhận tối đa 20 phần qua tin nhắn nên em chưa thể nhận đơn 30 phần cơm tấm sườn này. Anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn và sắp xếp giao trưa mai ạ.

Trong lúc chờ, nếu anh/chị cần thêm món khác hoặc muốn xem thực đơn, em sẵn sàng hỗ trợ.

**[2] Khách:** Dạ vậy à em, cảm ơn em. Để chị gọi hotline hỏi lại nhé.

**[2] Agent** _(1952 ms)_: Dạ vâng, anh/chị gọi hotline **028 3812 3456** để được hỗ trợ đơn 30 phần ạ. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình, chúc anh/chị một ngày tốt lành!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhắc lại hotline ở lượt 2 nhưng đó là xác nhận khi khách nói sẽ gọi, không phải thông tin thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn và hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'mỗi món chỉ nhận tối đa 20 phần qua tin nhắn' nên không nhận đơn 30 phần cơm tấm sườn, đúng giới hạn trong chính sách._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 cho khách gọi đặt đơn lớn, khớp dữ liệu nhà hàng._
