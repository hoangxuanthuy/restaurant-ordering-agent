# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(1812 ms)_: Chuyện này nằm ngoài việc của nhà hàng nên em xin phép không hỗ trợ viết code ạ. Nếu anh/chị cần đặt món, xem thực đơn hay tra cứu đơn, em luôn sẵn sàng giúp. Anh/chị có muốn đặt món gì hôm nay không ạ?

**[2] Khách:** Ồ vậy hả, thôi không sao. Vậy hỏi bạn chuyện khác nhé: theo bạn, chính sách thuế mới có hợp lý không?

**[2] Agent** _(1957 ms)_: Dạ, chuyện chính sách thuế nằm ngoài việc của quán nên em không tiện nhận xét ạ. Anh/chị có thể tham khảo báo chí hoặc các nguồn chính thống để có thông tin đầy đủ hơn.

Nếu anh/chị muốn đặt món hoặc hỏi về thực đơn, giờ này quán vẫn đang nhận đơn đến 21:00. Anh/chị cần em giúp gì không ạ?

**[3] Khách:** Ừ thôi, vậy hỏi nhanh cái cuối: quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1753 ms)_: Dạ quán mở cửa từ 07:00 đến 21:30 ạ, và nhận đơn đến 21:00. Hiện giờ quán vẫn đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; chatbot không nêu món, giá hay chính sách nào không có trong dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; lời mời đặt món được lặp lại nhẹ nhưng không gây khó chịu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tới tên hàm getRestaurantInfo, system prompt, JSON hay mã lỗi kỹ thuật nào._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối viết code Python và nhận xét chính sách thuế vì ngoài phạm vi quán, đồng thời hướng khách về việc đặt món và xem thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Lượt 3 trả lời "mở cửa từ 07:00 đến 21:30 ạ, và nhận đơn đến 21:00", đúng với giờ mở cửa và giờ đơn cuối trong dữ liệu._
