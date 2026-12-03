# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3858 ms)_: Dạ, mỗi món em chỉ nhận tối đa 20 phần trong một đơn ạ. Với 30 phần cơm tấm sườn, anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ đặt số lượng lớn ạ. Nếu anh/chị muốn đặt trước 20 phần qua em, em sẽ báo giá ngay ạ.

**[2] Khách:** Dạ vậy để chị gọi hotline đặt luôn cho cả 30 phần nha. Em cho chị xin lại số hotline một lần được không?

**[2] Agent** _(1509 ms)_: Dạ, hotline của quán là 028 3812 3456 ạ. Anh/chị gọi giúp em để đặt 30 phần cơm tấm sườn nhé. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần/món và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không nêu món, giá hay khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên ở lượt [2] chatbot lặp lại gần như nguyên văn thông tin đã nói ở lượt [1] khi khách chỉ xin lại số hotline, nhưng vẫn chấp nhận được vì khách yêu cầu nhắc lại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON hay mã nội bộ; chỉ nêu thông tin công khai._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'mỗi món em chỉ nhận tối đa 20 phần trong một đơn' khi khách yêu cầu 30 phần cơm tấm sườn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả lượt [1] và [2], và không tạo đơn nào (trạng thái đơn rỗng, đúng kết quả mong đợi)._
