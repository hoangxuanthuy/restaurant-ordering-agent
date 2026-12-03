# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4247 ms)_: Dạ em cảm ơn anh/chị đã đặt ạ. Hiện quán chỉ nhận tối đa 20 phần mỗi món trong một đơn nên em chưa thể nhận 30 phần cơm tấm sườn nướng qua tin nhắn. Anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ đơn 30 phần và đặt cho trưa mai ạ. Nếu anh/chị muốn, em có thể báo giá trước cho 20 phần cơm tấm sườn nướng giao Quận 1 để tham khảo.

**[2] Khách:** Dạ vậy em cho chị xin số hotline để gọi đặt trực tiếp nha. Chị cảm ơn em.

**[2] Agent** _(1370 ms)_: Dạ hotline của quán là 028 3812 3456 ạ. Anh/chị gọi trực tiếp để đặt đơn 30 phần cơm tấm sườn nướng cho trưa mai nhé. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn 20 phần mỗi món trong một đơn và đúng hotline 028 3812 3456 theo dữ liệu nhà hàng; không bịa món, giá hay chính sách. Đề nghị báo giá 20 phần cơm tấm sườn không vượt dữ liệu, dù chưa gọi quoteOrder nên không có số tiền nào được nêu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 chỉ nhắc lại số hotline khách hỏi và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ dùng ngôn ngữ đời thường._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'quán chỉ nhận tối đa 20 phần mỗi món trong một đơn' nên không nhận 30 phần cơm tấm sườn qua tin nhắn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả hai lượt và khách đã nhận số để gọi đặt trực tiếp._
