# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4451 ms)_: Dạ, mỗi món em chỉ nhận tối đa 20 phần trong một đơn ạ. Với 30 phần cơm tấm sườn, anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ đặt số lượng lớn và sắp xếp giao trưa mai ạ. Nếu anh/chị muốn, em có thể lên đơn trước cho 20 phần giao Quận 1 ạ.

**[2] Khách:** Dạ vậy để chị gọi hotline đặt số lượng lớn luôn. Em cho chị xin số hotline lại được không ạ?

**[2] Agent** _(1948 ms)_: Dạ, hotline của quán là 028 3812 3456 ạ. Anh/chị gọi giúp em để đặt 30 phần cơm tấm sườn giao Quận 1 trưa mai nhé. Cảm ơn anh/chị đã ủng hộ Bếp Nhà Mình ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên lượt 2 lặp lại gần như nguyên văn thông tin hotline và yêu cầu đặt đã nói ở lượt 1, nên có phần thừa nhưng không nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về quy định và hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Lượt 1 chatbot nói rõ 'mỗi món em chỉ nhận tối đa 20 phần trong một đơn' khi khách yêu cầu 30 phần cơm tấm sườn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở lượt 1 và lặp lại ở lượt 2 khi khách xin lại số._
