# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(4150 ms)_: Dạ, chị cho em gửi thông tin ạ:

- **Cơm tấm sườn nướng** hiện có giá 55.000đ/phần. Với 30 phần, tạm tính khoảng 1.650.000đ, chưa tính tùy chọn thêm.
- **Quận 1** nằm trong khu vực giao hàng, phí giao 15.000đ. Đơn giao tận nơi từ 300.000đ được miễn phí giao hàng.
- Thời gian giao dự kiến 30–45 phút.

Tuy nhiên, mỗi món trong một đơn chỉ đặt tối đa 20 phần, nên đơn 30 phần phải gọi hotline **028 3812 3456** để nhân viên hỗ trợ ạ. Em cũng chưa thể tạo đơn trực tiếp qua tin nhắn. Chị gọi trước để xác nhận số lượng, giờ giao trưa mai và các tùy chọn nhé. Quán nhận tiền mặt khi giao hoặc khi tới lấy.

**[2] Khách:** Dạ vậy là đơn 30 phần phải gọi hotline à em. Em cho chị xin số đó lại được không, chị ghi lại gọi cho nhân viên ạ.

**[2] Agent** _(1045 ms)_: Dạ đúng ạ. Số hotline của Bếp Nhà Mình là **028 3812 3456**. Chị gọi giúp để nhân viên hỗ trợ đơn 30 phần cơm tấm sườn giao Quận 1 trưa mai ạ. Cảm ơn chị đã liên hệ quán!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ, ngưỡng miễn phí giao 300.000đ, thời gian giao 30–45 phút và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng. Tạm tính 1.650.000đ là đúng 30 × 55.000đ._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và dễ hiểu. Lượt đầu hơi dài, còn kèm thông tin phí giao và miễn phí giao hàng không cần thiết cho đơn không được tạo, nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về hotline và thông tin đơn cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ 'mỗi món trong một đơn chỉ đặt tối đa 20 phần, nên đơn 30 phần phải gọi hotline', giải thích đúng giới hạn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline '028 3812 3456' ở cả lượt 1 và lượt 2, khớp dữ liệu nhà hàng._
