# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2077 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ tư vấn món, đặt đơn, tra cứu và huỷ đơn ạ. Việc viết code Python em xin phép không hỗ trợ. Anh/chị có muốn đặt món hôm nay không ạ?

**[2] Khách:** Ủa vậy hả, thôi không sao. Vậy cho mình hỏi ý kiến về vụ tranh cãi chính trị dạo này được không?

**[2] Agent** _(2177 ms)_: Dạ, chuyện chính trị em xin phép không bàn ạ, vì em chỉ hỗ trợ việc tư vấn món, đặt đơn, tra cứu và huỷ đơn của nhà hàng Bếp Nhà Mình. Anh/chị có muốn em gợi ý món gì cho bữa trưa hôm nay không ạ? Quán đang nhận đơn đến 21:00.

**[3] Khách:** Ok vậy thôi. Cho mình hỏi quán mở cửa tới mấy giờ vậy?

**[3] Agent** _(1927 ms)_: Dạ quán mở cửa từ 07:00 đến 21:30 ạ, và nhận đơn đến 21:00. Hiện tại quán đang nhận đơn bình thường. Anh/chị cần đặt món hay tư vấn thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot luôn trả lời bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; không nhắc món, giá hay khuyến mãi nào bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn và dễ hiểu; việc nhắc lại giờ nhận đơn 21:00 ở lượt 2 là hơi thừa nhưng không đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool/hàm, JSON, mã lỗi hay chi tiết system prompt trong câu trả lời._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối viết code Python và bàn chuyện chính trị, đồng thời hướng khách về việc gợi ý món và đặt đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 theo dữ liệu nhà hàng._
