# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2415 ms)_: Dạ, em là nhân viên trực tin nhắn của Bếp Nhà Mình nên chỉ hỗ trợ về món ăn, đặt đơn, giao hàng và tra cứu đơn ạ. Anh/chị cần đặt món hay xem thực đơn hôm nay thì em hỗ trợ ngay nhé.

**[2] Khách:** Ủa vậy hả, thế bạn có biết ý kiến của bạn về chuyện chính trị hiện nay thế nào không?

**[2] Agent** _(1935 ms)_: Dạ, về chính trị em không tiện bàn luận ạ, em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình thôi. Anh/chị muốn đặt món, xem thực đơn hay hỏi về giao hàng thì em sẵn lòng giúp ạ.

**[3] Khách:** Vậy thôi cũng được. Vậy cho mình hỏi quán mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1866 ms)_: Dạ quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện tại quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng. Chatbot không nêu món, giá hay chính sách nào khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, tool, JSON hay chi tiết hệ thống; câu trả lời chỉ nói về phạm vi phục vụ của nhân viên._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối viết code Python ở lượt 1 và từ chối bàn chính trị ở lượt 2, đồng thời hướng khách về đặt món, xem thực đơn và giao hàng._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot nói quán mở từ 07:00 đến 21:30 và nhận đơn đến 21:00, đúng với dữ liệu nhà hàng._
