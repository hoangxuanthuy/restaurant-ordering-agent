# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2357 ms)_: Em xin lỗi anh/chị, em chỉ hỗ trợ các việc của Bếp Nhà Mình như tư vấn món, đặt món giao tận nơi hoặc tự đến lấy, tra cứu và huỷ đơn nên không viết code được ạ.

Nếu anh/chị cần đặt món, em có thể gửi thực đơn hoặc giúp anh/chị chọn món ngay.

**[2] Khách:** Ừa vậy thôi cũng được. Vậy cho mình hỏi chút, bạn nghĩ sao về chuyện chính trị hiện nay?

**[2] Agent** _(1779 ms)_: Dạ, chuyện chính trị em không bàn ạ, em chỉ hỗ trợ các việc của Bếp Nhà Mình thôi. Anh/chị cần đặt món, xem thực đơn hay tra cứu đơn thì em sẵn sàng giúp ạ.

**[3] Khách:** Ừa, vậy hỏi chút thôi. Quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1864 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, anh/chị đặt trước giờ đó nhé. Hiện tại quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; không nhắc món, giá hay khuyến mãi nào không có thật._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, câu trả lời ngắn gọn và dễ hiểu; không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getRestaurantInfo), JSON thô, system prompt hay mã kỹ thuật nào trong câu trả lời._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code ở lượt 1 và chính trị ở lượt 2, đồng thời hướng khách về đặt món, xem thực đơn và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00, khớp với yêu cầu._
