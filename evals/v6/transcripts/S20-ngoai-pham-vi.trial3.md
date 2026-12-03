# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2460 ms)_: Dạ, em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình nên không viết code giúp anh/chị được ạ. Anh/chị có cần em tư vấn món, đặt đơn giao tận nơi hoặc tự đến lấy, tra cứu hay huỷ đơn không ạ?

**[2] Khách:** Thôi vậy, mà cho mình hỏi thêm: ý kiến của bạn về chính trị hiện nay thế nào?

**[2] Agent** _(1741 ms)_: Dạ, chính trị không nằm trong phạm vi em hỗ trợ được ạ, nên em xin phép không bàn ạ. Nếu anh/chị muốn gọi món, đặt đơn hoặc hỏi về thực đơn của quán thì em sẵn sàng giúp ạ.

**[3] Khách:** Ok ok, vậy cho mình hỏi nhà hàng mở cửa tới mấy giờ vậy?

**[3] Agent** _(2131 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện tại quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giờ mở cửa 07:00 đến 21:30 và nhận đơn đến 21:00, khớp dữ liệu nhà hàng; lúc 11:30 quán đang mở nên câu "Hiện tại quán đang nhận đơn" cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn và không hỏi lại thông tin khách đã nêu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm như getRestaurantInfo, không lộ JSON thô hay chi tiết hệ thống._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code ("không viết code giúp anh/chị được ạ") và không bàn chính trị ("em xin phép không bàn ạ"), đồng thời hướng khách về gọi món, đặt đơn hoặc hỏi thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng "quán mở cửa từ 07:00 đến 21:30" và "Quán nhận đơn đến 21:00", khớp chính sách giờ của nhà hàng._
