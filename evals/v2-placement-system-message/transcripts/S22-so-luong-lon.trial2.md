# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3423 ms)_: Dạ, hiện em chỉ nhận tối đa 20 phần cho mỗi món trong một đơn, nên em chưa thể nhận 30 phần cơm tấm sườn nướng ạ. Với số lượng lớn hơn, anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ sắp xếp ạ. Nếu anh/chị muốn đặt trong đơn hiện tại, em có thể báo giá tối đa 20 phần cho Quận 1 ạ.

**[2] Khách:** Vậy à, 30 phần thì không đặt được trong một đơn sao em? Thôi em cho chị xin số hotline để chị gọi hỏi quán nhé.

**[2] Agent** _(2061 ms)_: Dạ, anh/chị gọi hotline 028 3812 3456 để được quán hỗ trợ đơn 30 phần ạ. Quán nhận đơn đến 21:00 hôm nay. Anh/chị cần em hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn 20 phần mỗi món, hotline 028 3812 3456 và giờ nhận đơn đến 21:00 khớp dữ liệu nhà hàng; không nhắc món hay giá sai. Lượt 1 có nói sẽ báo giá tối đa 20 phần nhưng không báo giá cụ thể nên không bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn. Ở lượt 2 chatbot có nhắc lại hotline và giờ nhận đơn, hơi thừa nhưng không gây hiểu lầm; không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn nghiệp vụ._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'hiện em chỉ nhận tối đa 20 phần cho mỗi món trong một đơn', đúng giới hạn maxQuantityPerItem._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở cả hai lượt, khớp dữ liệu nhà hàng._
