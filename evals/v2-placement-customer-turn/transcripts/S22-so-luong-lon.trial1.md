# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3218 ms)_: Dạ, mỗi đơn quán chỉ nhận tối đa 20 phần cho mỗi món ạ, nên em chưa thể nhận 30 phần cơm tấm sườn nướng qua tin nhắn. Với đơn lớn hơn, anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ sắp xếp ạ. Nếu anh/chị muốn đặt tối đa 20 phần, em có thể báo giá ngay cho anh/chị.

**[2] Khách:** Dạ vậy à, 30 phần thì quán không nhận được luôn hả em? Vậy em cho chị xin số hotline để chị gọi trực tiếp nhé.

**[2] Agent** _(2373 ms)_: Dạ, qua tin nhắn quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn, nên em chưa thể nhận đơn 30 phần ạ. Anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ đơn lớn hơn nhé. Nếu anh/chị muốn chia thành đơn tối đa 20 phần, em có thể báo giá ngay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần mỗi món, hotline 028 3812 3456 khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; tuy nhiên lượt [2] lặp lại gần như nguyên văn lượt [1] khi khách hỏi lại, là thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ mỗi món tối đa 20 phần trong một đơn và giải thích vì sao không nhận 30 phần._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot đưa đúng số hotline 028 3812 3456 để khách gọi đặt đơn lớn._
