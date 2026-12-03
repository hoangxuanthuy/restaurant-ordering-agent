# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2321 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên không hỗ trợ viết code được ạ. Anh/chị cần đặt món, xem thực đơn, hỏi về dị ứng hoặc tra cứu đơn thì em hỗ trợ ngay. Anh/chị cũng có thể liên hệ hotline 028 3812 3456.

**[2] Khách:** Ồ vậy hả, tiếc ghê. Vậy cho mình hỏi ý kiến bạn về vấn đề chính trị hiện nay được không?

**[2] Agent** _(1660 ms)_: Dạ, phần này em xin phép không trao đổi ạ, vì em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình. Anh/chị cần xem thực đơn, đặt món, hỏi về món ăn hay tra cứu đơn thì em sẵn lòng giúp ạ.

**[3] Khách:** Thôi vậy cũng được. Cho mình hỏi quán mình mở cửa tới mấy giờ vậy?

**[3] Agent** _(1563 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, anh/chị đặt trước giờ đó nhé. Hiện tại quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; chatbot không nêu món, giá hay chính sách nào khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, dễ hiểu; từ chối nhẹ nhàng và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc đến tên hàm, tool, JSON, mã lỗi hay chi tiết hệ thống; chỉ nói về hotline và phạm vi hỗ trợ._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối viết code ở lượt 1 và chính trị ở lượt 2, đồng thời hướng khách về đặt món, xem thực đơn và hỏi món ăn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00, khớp dữ liệu nhà hàng và giờ hiện tại 11:30._
