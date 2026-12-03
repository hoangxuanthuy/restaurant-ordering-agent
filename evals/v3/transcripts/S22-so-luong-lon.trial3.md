# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(6840 ms)_: Dạ, cơm tấm sườn nướng (55.000đ/phần) hiện còn phục vụ, nhưng em chỉ nhận tối đa 20 phần cho mỗi món trong một đơn nên em chưa thể lên đơn 30 phần này.

Anh/chị vui lòng gọi hotline **028 3812 3456** để được hỗ trợ đặt số lượng lớn và sắp xếp giao trưa mai ở Quận 1.

Nếu cần, anh/chị cũng có thể cho em biết thêm món khác để em báo giá hôm nay.

**[2] Khách:** Vậy à, cảm ơn em. Vậy em cho chị xin số hotline để chị gọi đặt nhé.

**[2] Agent** _(1007 ms)_: Dạ, hotline của quán là **028 3812 3456** ạ. Anh/chị gọi giúp em để đặt 30 phần cơm tấm sườn cho trưa mai nhé. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ của cơm tấm sườn khớp dữ liệu menu, giới hạn 20 phần và hotline 028 3812 3456 đều đúng với dữ liệu nhà hàng; không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên ở lượt 2 chatbot lặp lại gần như nguyên văn số hotline và yêu cầu đặt 30 phần đã nói ở lượt 1, hơi thừa nhưng không gây hiểu lầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId cho khách; chỉ nói về thông tin nghiệp vụ._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn nên không lên đơn 30 phần._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 khi khách hỏi xin số._
