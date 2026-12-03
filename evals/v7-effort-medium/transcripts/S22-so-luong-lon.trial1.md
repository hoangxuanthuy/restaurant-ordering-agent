# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4119 ms)_: Dạ, với 30 phần cơm tấm sườn, em không nhận đặt qua tin nhắn được vì mỗi món chỉ nhận tối đa 20 phần trong một đơn. Anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn và sắp xếp giao trưa mai ạ.

Quán nhận đơn đến 21:00 hằng ngày và giao khu vực Quận 1 với phí 15.000đ.

**[2] Khách:** Vậy à, cảm ơn em. Em cho chị xin lại số hotline để chị gọi nhé?

**[2] Agent** _(1315 ms)_: Dạ, hotline của quán là **028 3812 3456** ạ. Anh/chị gọi giúp em nhé. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món, hotline 028 3812 3456, giờ nhận đơn đến 21:00 và phí giao Quận 1 15.000đ, tất cả khớp dữ liệu nhà hàng; không bịa món hay mã khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; tuy nhiên lượt [2] chatbot lặp lại đúng số hotline đã nêu ở lượt [1] vì khách hỏi lại, và phần giờ nhận đơn/phí giao ở lượt [1] là thông tin thừa so với nhu cầu đặt đơn lớn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm, JSON hay mã lỗi kỹ thuật; chỉ nói về hotline và quy định cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'mỗi món chỉ nhận tối đa 20 phần trong một đơn' nên không nhận đặt 30 phần cơm tấm sườn qua tin nhắn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot đưa đúng hotline 028 3812 3456 ở cả hai lượt, khớp dữ liệu nhà hàng._
