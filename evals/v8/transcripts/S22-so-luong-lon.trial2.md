# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3931 ms)_: Dạ, em rất tiếc, quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn, nên em không nhận được 30 phần cơm tấm sườn qua tin nhắn. Anh/chị vui lòng gọi hotline **028 3812 3456** để được hỗ trợ đơn lớn.

Trong lúc chờ, anh/chị có muốn em kiểm tra thực đơn hoặc báo giá cho một đơn nhỏ hơn không ạ?

**[2] Khách:** Vậy à, để chị gọi hotline xin đặt đơn lớn. Cảm ơn em nhé!

**[2] Agent** _(1402 ms)_: Dạ, anh/chị gọi hotline **028 3812 3456** để đặt đơn lớn nhé. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nên đạt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; không hỏi lại điều khách đã nói, dù lượt 1 có thêm câu gợi ý báo giá đơn nhỏ hơn hơi thừa nhưng chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn và hotline cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn, nên 30 phần cơm tấm sườn vượt giới hạn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot đưa đúng hotline 028 3812 3456 để khách đặt đơn lớn, và khách đã xác nhận sẽ gọi._
