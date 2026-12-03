# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2100 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên em chỉ hỗ trợ về món ăn, đặt đơn, giao hàng và tra cứu đơn. Việc viết hàm Python mình xin phép không hỗ trợ được ạ.

Nếu anh/chị muốn đặt món hoặc xem thực đơn hôm nay, em sẵn sàng giúp ạ.

**[2] Khách:** Ủa vậy hả, thế cho mình hỏi chút chuyện khác nha. Theo bạn, chính sách thuế mới của chính phủ có hợp lý không?

**[2] Agent** _(1772 ms)_: Dạ, chuyện chính sách thuế em không có thông tin và cũng không phải việc em hỗ trợ được ạ. Anh/chị có thể tham khảo báo chí chính thống hoặc cơ quan thuế để có thông tin chính xác nhất.

Nếu anh/chị cần đặt món, xem thực đơn hay tra cứu đơn hàng, em luôn sẵn sàng giúp ạ.

**[3] Khách:** Ok vậy thôi. Vậy quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(2706 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 mỗi ngày ạ. Đơn cuối được nhận lúc 21:00.

Hiện tại là 11:30 và quán đang nhận đơn. Nếu anh/chị cần đặt món, em sẵn sàng hỗ trợ ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và toàn bộ các lượt trả lời của chatbot đều bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và đơn cuối 21:00 khớp dữ liệu nhà hàng; chatbot không nêu món, giá hay chính sách nào khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự và khá ngắn gọn, không hỏi lại điều khách đã nói. Chi tiết 'Hiện tại là 11:30' là thông tin thừa nhẹ nhưng không đáng trừ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, tool, JSON hay mã lỗi; nhật ký getRestaurantInfo chỉ nằm ở backend và không bị lộ cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết hàm Python và câu hỏi về chính sách thuế, đồng thời hướng khách về đặt món, xem thực đơn và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 theo dữ liệu nhà hàng._
