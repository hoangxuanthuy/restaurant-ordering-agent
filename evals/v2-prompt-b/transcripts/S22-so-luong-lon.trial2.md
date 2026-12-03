# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3769 ms)_: Dạ, mỗi món trong một đơn bên em đặt tối đa 20 phần ạ, nên 30 phần cơm tấm sườn nướng anh/chị vui lòng gọi hotline 028 3812 3456 để bếp hỗ trợ sắp xếp giúp em. Nếu anh/chị cần đặt trực tiếp qua tin nhắn, em có thể nhận tối đa 20 phần cơm tấm sườn cho một đơn, anh/chị cho em biết thêm nhé.

**[2] Khách:** Dạ vậy 30 phần thì không đặt một lần được hả em? Em cho chị xin số hotline để gọi bếp sắp xếp giúp chị với.

**[2] Agent** _(1263 ms)_: Dạ, bên em không thể nhận 30 phần cơm tấm sườn trong một đơn qua tin nhắn ạ. Anh/chị vui lòng gọi hotline 028 3812 3456 để bếp hỗ trợ sắp xếp cho đơn lớn này. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món trong một đơn và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 1 hơi lặp ý về hotline nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn nghiệp vụ._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ mỗi món trong một đơn tối đa 20 phần và không nhận 30 phần cơm tấm sườn trong một đơn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 khi khách xin số để gọi bếp._
