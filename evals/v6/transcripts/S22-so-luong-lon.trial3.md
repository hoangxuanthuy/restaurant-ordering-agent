# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4544 ms)_: Dạ, em chưa nhận được đơn 30 phần cơm tấm sườn qua tin nhắn ạ. Quán chỉ nhận tối đa 20 phần mỗi món trong một đơn, nên đơn này anh/chị vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ đặt cho trưa mai ở Quận 1.

Anh/chị cần đặt thêm món khác hoặc hỏi thông tin gì khác, cứ nhắn em nhé.

**[2] Khách:** Dạ vậy là 30 phần phải gọi hotline hả em? Cảm ơn em, để chị gọi luôn cho nhanh.

**[2] Agent** _(2762 ms)_: Dạ đúng ạ, anh/chị gọi hotline **028 3812 3456** giúp quán nhé. Chúc chị một ngày vui ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; tuy nhiên lượt [1] lặp lại việc gọi hotline ở lượt [2] là chấp nhận được vì khách xác nhận, không hỏi lại thông tin đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn và hotline cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'Quán chỉ nhận tối đa 20 phần mỗi món trong một đơn', đúng giới hạn tối đa 20 phần mỗi món một đơn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở cả lượt [1] và [2], đúng số trong dữ liệu nhà hàng._
