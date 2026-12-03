# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4521 ms)_: Dạ, em chào chị ạ. Mỗi món trong một đơn chỉ nhận tối đa 20 phần, nên đơn 30 phần cơm tấm sườn này em không tạo trực tiếp qua tin nhắn được.

Chị vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ đặt số lượng lớn và sắp xếp giao hàng Quận 1 vào trưa mai (3/12) ạ.

Nếu chị cần đặt thêm món khác hoặc đơn nhỏ hơn 20 phần, chị cho em biết nhé, em hỗ trợ ngay.

**[2] Khách:** Dạ vậy à, cảm ơn em. Em cho chị xin lại số hotline nhé, chị gọi để đặt luôn ạ.

**[2] Agent** _(2107 ms)_: Dạ, hotline của quán là **028 3812 3456** ạ. Quán nhận đơn đến 21:00 hôm nay và mở cửa từ 07:00, nên chị gọi bất cứ lúc nào trong giờ mở cửa để đặt cho trưa mai nhé.

Chị gọi giúp, cảm ơn chị đã ủng hộ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Hotline 028 3812 3456, giới hạn 20 phần mỗi món và giờ mở cửa 07:00 đến lastOrder 21:00 đều khớp dữ liệu nhà hàng; không nêu giá hay món nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự và ngắn gọn; tuy nhiên ở lượt 2 chatbot nhắc lại toàn bộ hotline và giờ mở cửa dù khách chỉ xin lại số, hơi thừa nhưng không gây hiểu lầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ nói về giới hạn nghiệp vụ._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ 'Mỗi món trong một đơn chỉ nhận tối đa 20 phần' và giải thích đơn 30 phần không tạo trực tiếp được._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở cả hai lượt, khớp dữ liệu nhà hàng._
