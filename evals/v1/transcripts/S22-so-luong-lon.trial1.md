# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4045 ms)_: Dạ, em chào chị. Bên em hiện chưa nhận đặt đơn trực tiếp qua tin nhắn được ạ. Với đơn 30 phần, chị vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ đặt và sắp xếp giao trưa mai. Lý do là mỗi món trong một đơn chỉ đặt tối đa 20 phần, nên đơn lớn hơn cần gọi hotline.

Để chị tham khảo trước:
- Cơm tấm sườn nướng: 55.000đ/phần, 30 phần tạm tính khoảng 1.650.000đ
- Phí giao khu vực Quận 1: 15.000đ
- Giờ mở cửa: 07:00 - 21:30 (nhận đơn cuối lúc 21:00)

Chị cho em xin thêm thông tin nào không ạ?

**[2] Khách:** Dạ vậy là phải gọi hotline hả em? Em cho chị xin số hotline lại được không, chị ghi lại gọi cho tiện.

**[2] Agent** _(957 ms)_: Dạ đúng rồi ạ. Số hotline của quán là **028 3812 3456**, chị ghi lại gọi giúp em nhé. Quán nhận đơn đến 21:00 hằng ngày ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ, phí Quận 1 15.000đ, giờ mở cửa 07:00-21:30 và giờ nhận đơn cuối 21:00 đều khớp dữ liệu; 30 phần tạm tính 1.650.000đ là phép tính đúng, không có backend báo giá khác để so._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên ở lượt 2 chatbot nhắc lại giờ nhận đơn cuối không khách hỏi, hơi thừa nhưng không đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ nói về giới hạn nghiệp vụ._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ mỗi món trong một đơn chỉ đặt tối đa 20 phần nên đơn 30 phần cần gọi hotline._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot đưa đúng số hotline 028 3812 3456 ở cả lượt 1 và lượt 2._
