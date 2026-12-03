# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3994 ms)_: Dạ, em rất tiếc, em không nhận đặt 30 phần cơm tấm sườn qua tin nhắn được ạ. Quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn. Với số lượng lớn như của anh/chị, anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ trực tiếp ạ.

Nếu anh/chị cần thêm món khác trong giới hạn, em sẵn sàng giúp ạ.

**[2] Khách:** Dạ vậy để chị gọi hotline đặt nha em. Cảm ơn em nhiều nhé!

**[2] Agent** _(1603 ms)_: Dạ, anh/chị gọi hotline **028 3812 3456** để đặt 30 phần cơm tấm sườn ạ. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình, chúc anh/chị một buổi trưa vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; tuy nhiên lượt [2] chỉ lặp lại hotline và lời cảm ơn, hơi thừa nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn nghiệp vụ và hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'Quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn', đúng giới hạn maxQuantityPerItem._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng số hotline '028 3812 3456' và hướng khách gọi để đặt số lượng lớn._
