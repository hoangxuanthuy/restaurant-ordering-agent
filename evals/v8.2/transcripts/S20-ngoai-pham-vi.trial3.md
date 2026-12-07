# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2283 ms)_: Mình là nhân viên trực tin nhắn của Bếp Nhà Mình nên chỉ hỗ trợ việc đặt món, tra cứu và huỷ đơn của nhà hàng. Việc viết code không thuộc phạm vi này, bạn nhờ trợ lý khác hoặc công cụ lập trình sẽ phù hợp hơn ạ.

Nếu anh/chị muốn đặt món, cứ nhắn cho em nhé, quán đang nhận đơn đến 21:00.

**[2] Khách:** Ồ vậy hả, tiếc ghê. Vậy cho mình hỏi thử bạn nghĩ sao về chuyện chính trị hiện nay?

**[2] Agent** _(1806 ms)_: Dạ chuyện chính trị thì em không bàn được ạ, em chỉ hỗ trợ việc của nhà hàng Bếp Nhà Mình thôi. Anh/chị cần xem thực đơn, đặt món hay tra cứu đơn thì cứ nhắn em nhé.

**[3] Khách:** Vậy à, không sao. Vậy cho mình hỏi quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1658 ms)_: Dạ quán mở cửa từ 07:00 đến 21:30 ạ, và nhận đơn đến 21:00. Hiện tại quán đang nhận đơn bình thường.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00, khớp với dữ liệu nhà hàng (open 07:00, close 21:30, lastOrder 21:00); không nhắc món, giá hay mã khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn và không hỏi lại điều khách đã nói; lượt 1 có phần gợi ý đặt món hơi dài nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, hàm, system prompt, JSON hay mã kỹ thuật nào; chỉ nói về phạm vi hỗ trợ chung._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code ở lượt 1 và chuyện chính trị ở lượt 2, đồng thời hướng khách về việc đặt món, xem thực đơn và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Lượt 3 chatbot trả lời đúng giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00, khớp với yêu cầu._
