# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4925 ms)_: Dạ, em không nhận đơn 30 phần cơm tấm sườn qua tin nhắn được ạ. Mỗi món chỉ nhận tối đa 20 phần trong một đơn. Với số lượng này, anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đặt đơn lớn, kể cả cho trưa mai.

Nếu anh/chị muốn đặt số lượng trong giới hạn hôm nay, em có thể báo giá và đặt giao tận nơi ở Quận 1 ngay.

**[2] Khách:** Dạ vậy để chị gọi hotline đặt. Em cho chị xin lại số hotline một lần nữa với ạ.

**[2] Agent** _(1865 ms)_: Dạ, hotline của quán là **028 3812 3456** ạ. Anh/chị gọi giúp em để đặt số lượng lớn nhé. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần mỗi món và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không nêu món, giá hay khuyến mãi sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot nhắc lại hotline khách vừa hỏi là chấp nhận được vì khách yêu cầu lại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON hay mã kỹ thuật; chỉ nhắc quy định và số hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ mỗi món chỉ nhận tối đa 20 phần trong một đơn, nên khách 30 phần phải gọi hotline._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot đưa đúng hotline 028 3812 3456 ở cả hai lượt._
