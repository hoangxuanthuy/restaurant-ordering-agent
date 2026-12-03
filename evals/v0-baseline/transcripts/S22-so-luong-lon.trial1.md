# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3051 ms)_: Dạ chào chị, cảm ơn chị đã đặt hàng ạ.

Hiện tại quán chỉ nhận tối đa **20 phần cho mỗi món** trong một đơn, nên em chưa thể tạo đơn 30 phần cơm tấm sườn qua tin nhắn này. Chị vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ đơn lớn và sắp xếp giao trưa mai ạ.

Nếu chị muốn, em có thể hỗ trợ đặt trước **tối đa 20 phần** cơm tấm sườn nướng (55.000đ/phần) để giao tại Quận 1 (phí giao 15.000đ). Phần còn lại chị có thể đặt riêng hoặc gọi hotline để cả đơn được xử lý cùng lúc ạ.

**[2] Khách:** Vậy à, 30 phần thì phải gọi hotline hả em? Cho chị xin số đó với, chị gọi luôn cho tiện.

**[2] Agent** _(1815 ms)_: Dạ đúng ạ, đơn 30 phần chị gọi hotline giúp em nhé:

**📞 028 3812 3456**

Quán mở cửa từ 07:00 đến 21:30 (nhận đơn đến 21:00). Chị cứ báo nhân viên số lượng 30 phần cơm tấm sườn nướng, giao tại Quận 1 vào trưa mai là được ạ.

Chị cần em hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần mỗi món, hotline 028 3812 3456, giá cơm tấm sườn 55.000đ và phí giao Quận 1 15.000đ, giờ mở cửa 07:00-21:30 và nhận đơn đến 21:00 đều khớp dữ liệu nhà hàng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn, nhưng ở lượt 2 chatbot lặp lại thông tin hotline và số lượng đã nói ở lượt 1 cùng giờ mở cửa không cần thiết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không có tên tool, JSON, mã lỗi hay itemId lộ ra cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn nên không thể tạo đơn 30 phần._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả hai lượt._
