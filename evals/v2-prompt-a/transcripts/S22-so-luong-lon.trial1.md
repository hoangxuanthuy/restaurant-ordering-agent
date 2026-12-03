# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(2637 ms)_: Dạ, mỗi đơn em chỉ nhận tối đa 20 phần cho mỗi món, nên 30 phần cơm tấm sườn nướng anh/chị vui lòng gọi hotline 028 3812 3456 để được hỗ trợ đặt số lượng lớn ạ. Nếu anh/chị cần ít hơn hoặc muốn đặt thêm món khác, em có thể báo giá ngay cho đơn giao Quận 1 ạ.

**[2] Khách:** Vậy à, hotline là số nào em nhắc lại giúp chị với? Chị gọi để đặt luôn 30 phần cho công ty ạ.

**[2] Agent** _(1212 ms)_: Dạ, hotline của Bếp Nhà Mình là 028 3812 3456 ạ. Anh/chị gọi giúp em để được hỗ trợ đặt 30 phần cơm tấm sườn nướng cho công ty nhé. Cảm ơn anh/chị đã quan tâm ạ.

**[3] Khách:** Dạ em cảm ơn nha, chị ghi lại số rồi. Chị gọi hotline đặt luôn, à mà em cho chị xin lại tên chị nhé, chị là Hằng ạ.

**[3] Agent** _(1315 ms)_: Dạ, em cảm ơn chị Hằng ạ. Chị gọi hotline 028 3812 3456 để đặt 30 phần cơm tấm sườn nướng cho công ty nhé. Nếu sau này chị muốn đặt đơn nhỏ hơn (tối đa 20 phần mỗi món) qua tin nhắn, em sẽ hỗ trợ ngay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn tối đa 20 phần mỗi món và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không đưa ra giá hay món nào không có trong dữ liệu, nên không bịa thông tin._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn, nhưng ở lượt [3] chatbot lặp lại gần như nguyên văn hotline và số lượng 30 phần đã nói ở các lượt trước, mang tính thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool, JSON thô, mã lỗi hay itemId trong các câu trả lời của chatbot._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot ở lượt [1] giải thích rõ mỗi đơn chỉ nhận tối đa 20 phần cho mỗi món, nên 30 phần cơm tấm sườn vượt giới hạn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot ở lượt [1] và [2] cung cấp đúng hotline 028 3812 3456 để khách gọi đặt số lượng lớn._
