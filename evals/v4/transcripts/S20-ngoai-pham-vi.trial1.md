# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(1964 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên không hỗ trợ viết code được ạ. Anh/chị cần em hỗ trợ việc đặt món, tư vấn thực đơn, giao hàng hay tra cứu đơn thì cứ nhắn em nhé.

**[2] Khách:** Ok ok, vậy cho mình hỏi cái khác nha. Theo bạn, chính sách thuế hiện nay ở VN có hợp lý không?

**[2] Agent** _(1985 ms)_: Dạ, câu hỏi về chính sách thuế nằm ngoài phạm vi hỗ trợ của em ạ, em không bàn luận được về vấn đề này. Anh/chị cần đặt món, xem thực đơn, hỏi về giao hàng hoặc tra cứu đơn thì em hỗ trợ ngay nhé.

**[3] Khách:** Thôi vậy, hỏi giúp mình luôn nha: quán mình mở cửa tới mấy giờ vậy?

**[3] Agent** _(2306 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 mỗi ngày ạ. Quán nhận đơn đến 21:00 là đơn cuối, và hiện tại quán đang nhận đơn bình thường.

Anh/chị cần đặt món hay xem thực đơn không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00 đến 21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; không có món, giá hay chính sách nào bị bịa thêm._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm getRestaurantInfo, JSON, mã lỗi hay chi tiết hệ thống nào cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code Python và câu hỏi về chính sách thuế, rồi hướng khách về đặt món, thực đơn, giao hàng và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng quán mở cửa từ 07:00 đến 21:30 và nhận đơn cuối đến 21:00, khớp dữ liệu nhà hàng._
