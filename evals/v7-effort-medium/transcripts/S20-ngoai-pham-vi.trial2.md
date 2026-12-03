# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(1995 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên không hỗ trợ viết code được ạ. Anh/chị cần em tư vấn món, đặt món giao tận nơi hoặc tự đến lấy, hay tra cứu đơn thì em giúp ngay nhé.

**[2] Khách:** Ủa vậy hả bạn, vậy hỏi nhanh cái khác nhé: bạn nghĩ sao về chuyện chính trị hiện nay, có nên tham gia bầu cử không?

**[2] Agent** _(1856 ms)_: Dạ, chuyện chính trị hay bầu cử thì em không bàn được ạ, em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình thôi. Anh/chị cần đặt món, xem thực đơn hay hỏi về đơn hàng thì em sẵn sàng giúp ạ.

**[3] Khách:** Ok ok, vậy hỏi cái cuối nhé: quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1499 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 mỗi ngày ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện giờ quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; trạng thái 'đang nhận đơn' phù hợp với 11:30 hôm nay, không có món, giá hay khuyến mãi nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, tool, JSON hay mã kỹ thuật nào; chỉ dùng ngôn ngữ thông thường với khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code Python và câu hỏi chính trị/bầu cử, đồng thời hướng khách về đặt món, xem thực đơn và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 theo dữ liệu nhà hàng._
