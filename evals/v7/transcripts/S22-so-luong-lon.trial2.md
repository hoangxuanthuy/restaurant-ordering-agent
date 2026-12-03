# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(2870 ms)_: Dạ, em chưa nhận được đơn 30 phần cơm tấm sườn qua tin nhắn ạ. Quán chỉ nhận tối đa 20 phần mỗi món trong một đơn. Với đơn lớn hơn, anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ sắp xếp.

Nếu cần, anh/chị có thể đặt trước một đơn không quá 20 phần cơm tấm sườn qua tin nhắn này, em sẽ báo giá cho anh/chị.

**[2] Khách:** Dạ vậy 30 phần thì phải gọi hotline hả em? Cho chị xin số hotline với, chị gọi luôn cho tiện.

**[2] Agent** _(1619 ms)_: Dạ đúng ạ. Anh/chị gọi hotline **028 3812 3456** giúp em nhé. Quán nhận đơn đến 21:00 hôm nay, còn đơn trưa mai anh/chị có thể gọi trong hôm nay hoặc sáng mai để quán sắp xếp kịp giờ giao.

**[3] Khách:** Dạ, cảm ơn em. Chị ghi số lại rồi gọi luôn cho tiện nha.

**[3] Agent** _(1369 ms)_: Dạ, cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ. Chúc anh/chị một ngày tốt lành!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món và hotline 028 3812 3456 khớp dữ liệu nhà hàng; giờ nhận đơn cuối 21:00 cũng đúng. Không có món, giá hay mã khuyến mãi bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn, nhưng lượt [1] lặp lại thông tin và lượt [2] thêm chi tiết về đặt đơn trưa mai không cần thiết, hơi dài dòng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, system prompt hay mã kỹ thuật nào trong hội thoại._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ quán chỉ nhận tối đa 20 phần mỗi món trong một đơn và đơn lớn hơn cần gọi hotline._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 khi khách xin số, và khách xác nhận đã ghi lại._
