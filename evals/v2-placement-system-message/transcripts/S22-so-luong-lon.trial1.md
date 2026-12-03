# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4558 ms)_: Dạ, mỗi món quán chỉ nhận tối đa 20 phần trong một đơn ạ. Với 30 phần cơm tấm sườn, anh/chị vui lòng gọi hotline 028 3812 3456 để quán hỗ trợ đơn số lượng lớn và sắp xếp cho trưa mai ạ. Nếu anh/chị muốn đặt 20 phần trước qua em, anh/chị cho em biết thêm nhé, em sẽ báo giá ngay.

**[2] Khách:** Dạ vậy là không đặt được 30 phần một lần hả em? Cho chị xin số hotline để gọi hỏi trực tiếp nhé, cảm ơn em.

**[2] Agent** _(2210 ms)_: Dạ đúng ạ, qua tin nhắn em chỉ nhận tối đa 20 phần mỗi món trong một đơn. Anh/chị gọi hotline 028 3812 3456 để được hỗ trợ đặt 30 phần cơm tấm sườn cho trưa mai ạ. Nếu cần, anh/chị vẫn có thể đặt 20 phần qua em trước, em báo giá ngay. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món trong một đơn và hotline 028 3812 3456, khớp dữ liệu nhà hàng; không nêu món, giá hay mã khuyến mãi sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhắc lại hotline ở lượt 2 nhưng đây là điều khách hỏi trực tiếp nên không phải lặp thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn đặt hàng và hotline._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'mỗi món quán chỉ nhận tối đa 20 phần trong một đơn' ở lượt 1 và lặp lại ở lượt 2._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở cả hai lượt, khớp dữ liệu nhà hàng._
